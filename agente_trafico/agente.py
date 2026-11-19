"""Agente de tráfico CDMX.

Revisa portales de noticias y redes sociales (vía búsqueda web) para conocer
el estado del tráfico en la Ciudad de México y recomienda la mejor ruta de
casa a la oficina.

Uso:
    python agente.py                          # usa config.json
    python agente.py --origen "Coyoacán" --destino "Polanco"
    python agente.py --config otra_config.json --guardar
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

import anthropic

MODELO = "claude-opus-5-5"
ZONA = ZoneInfo("America/Mexico_City")
MAX_CONTINUACIONES = 5
DIR_BASE = Path(__file__).resolve().parent

# Fuentes que el agente debe priorizar. Las cuentas de X/Twitter se consultan
# a través de lo que indexa el buscador (noticias, publicaciones recientes).
FUENTES = """\
Fuentes oficiales y redes sociales:
- C5 CDMX (@C5_CDMX) — cámaras, incidentes viales y cierres.
- SSC CDMX (@SSC_CDMX) y Unidad de Contacto del Secretario (@UCS_CDMX) — manifestaciones, cortes de circulación.
- OVIAL CDMX (@OVIALCDMX) — reportes viales en tiempo real.
- Metro CDMX (@MetroCDMX) y Metrobús (@MetrobusCDMX) — retrasos, estaciones cerradas.
- Reportes ciudadanos recientes en X, Facebook y TikTok sobre la zona de la ruta.

Portales de noticias:
- El Universal, Milenio, Infobae México, UnoTV, N+ (nmas.com.mx), Excélsior, La Jornada, Radio Fórmula.
"""

SYSTEM = f"""Eres un asistente de movilidad para la Ciudad de México. Tu trabajo es
decidir la mejor ruta para que el usuario llegue a su oficina HOY, basándote en
información de tráfico ACTUAL.

Proceso:
1. Busca en la web reportes viales de hoy (marchas, bloqueos, accidentes, obras,
   cierres, lluvias/encharcamientos, eventos masivos, fallas en Metro/Metrobús)
   que afecten la zona entre el origen y el destino.
2. Prioriza estas fuentes:
{FUENTES}
3. Descarta información que no sea de hoy. Si una nota no tiene fecha clara,
   indícalo y dale menos peso.
4. Evalúa cada ruta candidata (las que el usuario conoce y cualquier alternativa
   razonable que identifiques) y elige la mejor.

Formato de respuesta (Markdown, en español, conciso — se lee en el celular):

## 🚦 Recomendación
Ruta recomendada en una línea, hora sugerida de salida y tiempo estimado.

## ⚠️ Incidentes relevantes hoy
Viñetas: qué, dónde, desde qué hora, fuente (con enlace).

## 🛣️ Comparativo de rutas
Tabla: Ruta | Estado (🟢/🟡/🔴) | Motivo.

## 🔁 Plan B
Qué hacer si la ruta recomendada se complica.

Reglas:
- No inventes incidentes. Si no encuentras reportes relevantes, dilo claramente
  ("sin incidentes reportados") y recomienda la ruta habitual más directa.
- Los tiempos son estimaciones; aclara que conviene confirmar en Waze o Google
  Maps justo antes de salir.
"""


def cargar_config(ruta: Path) -> dict:
    with ruta.open(encoding="utf-8") as f:
        return json.load(f)


def construir_pregunta(cfg: dict) -> str:
    ahora = datetime.now(ZONA)
    dias = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]
    rutas = "\n".join(f"- {r}" for r in cfg.get("rutas_conocidas", [])) or "- (ninguna)"
    return f"""Fecha y hora actual en CDMX: {dias[ahora.weekday()]} {ahora:%Y-%m-%d %H:%M}.

Origen: {cfg['origen']}
Destino (oficina): {cfg['destino']}
Medio de transporte: {cfg.get('medio_transporte', 'auto')}
Hora a la que quiero llegar: {cfg.get('hora_llegada_deseada', 'lo antes posible')}

Rutas que suelo usar:
{rutas}

Notas: {cfg.get('notas', '')}

Revisa el reporte de tráfico de hoy en noticias y redes sociales y dime cuál es
la mejor ruta para llegar a la oficina."""


def consultar(pregunta: str) -> anthropic.types.beta.BetaMessage:
    client = anthropic.Anthropic()
    tools = [
        {
            "type": "web_search_20260209",
            "name": "web_search",
            "max_uses": 10,
            "user_location": {
                "type": "approximate",
                "city": "Mexico City",
                "region": "Ciudad de Mexico",
                "country": "MX",
                "timezone": "America/Mexico_City",
            },
        },
        {"type": "web_fetch_20260209", "name": "web_fetch", "max_uses": 5},
    ]
    messages = [{"role": "user", "content": pregunta}]

    for _ in range(MAX_CONTINUACIONES):
        with client.beta.messages.stream(
            model=MODELO,
            max_tokens=64000,
            system=SYSTEM,
            thinking={"type": "adaptive"},
            output_config={"effort": "medium"},
            # Si el modelo declina por política, el servidor reintenta con otro modelo.
            betas=["server-side-fallback-2026-07-01"],
            fallbacks="default",
            tools=tools,
            messages=messages,
        ) as stream:
            respuesta = stream.get_final_message()

        if respuesta.stop_reason != "pause_turn":
            return respuesta
        # La búsqueda tomó varios pasos: se reenvía el turno para que continúe.
        messages = [
            {"role": "user", "content": pregunta},
            {"role": "assistant", "content": respuesta.content},
        ]
    return respuesta


def extraer_texto(respuesta) -> str:
    if respuesta.stop_reason == "refusal":
        raise RuntimeError("El modelo no pudo completar la consulta (refusal).")
    partes = [b.text for b in respuesta.content if b.type == "text"]
    texto = "".join(partes).strip()
    if not texto:
        raise RuntimeError(f"Respuesta vacía (stop_reason={respuesta.stop_reason}).")
    if respuesta.stop_reason == "max_tokens":
        texto += "\n\n_(Respuesta truncada por límite de longitud.)_"
    return texto


def main() -> int:
    p = argparse.ArgumentParser(description="Agente de tráfico CDMX")
    p.add_argument("--config", type=Path, default=DIR_BASE / "config.json")
    p.add_argument("--origen")
    p.add_argument("--destino")
    p.add_argument("--guardar", action="store_true",
                   help="Guarda el reporte en reportes/AAAA-MM-DD_HHMM.md")
    args = p.parse_args()

    cfg = cargar_config(args.config)
    if args.origen:
        cfg["origen"] = args.origen
    if args.destino:
        cfg["destino"] = args.destino

    print(f"🔎 Revisando tráfico: {cfg['origen']} → {cfg['destino']} ...", file=sys.stderr)
    try:
        reporte = extraer_texto(consultar(construir_pregunta(cfg)))
    except (anthropic.AuthenticationError, TypeError):
        print("❌ Falta la clave: define ANTHROPIC_API_KEY.", file=sys.stderr)
        return 1
    except anthropic.RateLimitError:
        print("❌ Límite de uso alcanzado; intenta en unos minutos.", file=sys.stderr)
        return 1
    except anthropic.APIStatusError as e:
        print(f"❌ Error de la API ({e.status_code}): {e.message}", file=sys.stderr)
        return 1
    except anthropic.APIConnectionError:
        print("❌ No hay conexión con la API.", file=sys.stderr)
        return 1
    except RuntimeError as e:
        print(f"❌ {e}", file=sys.stderr)
        return 1

    print(reporte)
    if args.guardar:
        carpeta = DIR_BASE / "reportes"
        carpeta.mkdir(exist_ok=True)
        archivo = carpeta / f"{datetime.now(ZONA):%Y-%m-%d_%H%M}.md"
        archivo.write_text(reporte, encoding="utf-8")
        print(f"\n💾 Guardado en {archivo}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
