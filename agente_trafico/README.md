# 🚦 Agente de tráfico CDMX

Revisa portales de noticias y redes sociales (C5, SSC, OVIAL, Metro, Metrobús,
El Universal, Milenio, N+, Infobae, etc.) para conocer el tráfico de **hoy** en
la Ciudad de México y recomienda la mejor ruta para llegar a la oficina.

Usa Claude (`claude-opus-5-5`) con búsqueda y lectura web del lado del servidor:
no hay que mantener scrapers ni cuentas de X.

## Qué entrega

- **Recomendación**: ruta, hora sugerida de salida y tiempo estimado.
- **Incidentes de hoy**: marchas, bloqueos, accidentes, obras, lluvias — con enlace a la fuente.
- **Comparativo de rutas** 🟢🟡🔴.
- **Plan B**.

## Configuración

1. Edita `config.json` con tu origen, oficina, hora de llegada y las rutas que sueles usar.
2. Instala y define tu clave de API (https://platform.claude.com):

```bash
pip install -r requirements.txt
export ANTHROPIC_API_KEY="sk-ant-..."
```

## Uso

```bash
python agente.py                                   # usa config.json
python agente.py --origen "Coyoacán" --destino "Polanco"
python agente.py --guardar                         # guarda en reportes/
```

## Ejecución automática cada mañana (GitHub Actions)

El workflow `.github/workflows/trafico-cdmx.yml` corre de lunes a viernes a las
7:10 a.m. (hora CDMX) y publica el reporte en el resumen de la ejecución.

1. En GitHub: **Settings → Secrets and variables → Actions → New repository secret**,
   nombre `ANTHROPIC_API_KEY`.
2. Para correrlo a mano: pestaña **Actions → Reporte de tráfico CDMX → Run workflow**.

## Limitaciones

- Las publicaciones de redes sociales se obtienen a través de lo que indexa el
  buscador; algo publicado hace minutos puede no aparecer todavía.
- Los tiempos son estimaciones: confirma en Waze o Google Maps antes de salir.
- Costo aproximado: unos centavos de dólar por consulta (tokens + búsquedas web).
