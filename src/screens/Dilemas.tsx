import { useMemo, useState } from 'react';
import { DILEMAS, PATRONES, XP, type Dilema, type Patron } from '../data/content';
import { useApp } from '../store';

const POR_RONDA = 5;

function barajar<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Dilemas() {
  const { s, terminarRondaDilema } = useApp();
  const [jugando, setJugando] = useState(false);
  const [semilla, setSemilla] = useState(0);
  const ronda = useMemo<Dilema[]>(() => barajar(DILEMAS).slice(0, POR_RONDA).map((d) => ({ ...d, opciones: barajar(d.opciones) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [semilla]);
  const [i, setI] = useState(0);
  const [resp, setResp] = useState<Patron[]>([]);
  const [fin, setFin] = useState(false);

  const total = Object.values(s.patrones).reduce((x, y) => x + y, 0);
  const dominante = total
    ? (Object.entries(s.patrones).sort((a, b) => b[1] - a[1])[0][0] as Patron)
    : null;

  const empezar = () => { setSemilla((x) => x + 1); setI(0); setResp([]); setFin(false); setJugando(true); };

  const elegir = (p: Patron) => {
    const nuevas = [...resp, p];
    setResp(nuevas);
    if (i + 1 < ronda.length) setI(i + 1);
    else { terminarRondaDilema(nuevas); setFin(true); }
  };

  if (jugando && !fin) {
    const d = ronda[i];
    return (
      <div className="pantalla fade">
        <div className="leccion-top">
          <button className="btn icono" onClick={() => setJugando(false)} aria-label="Salir">✕</button>
          <div className="barra fina flex"><div style={{ width: `${(i / ronda.length) * 100}%` }} /></div>
          <small className="muted">{i + 1}/{ronda.length}</small>
        </div>
        <div key={d.id} className="fade">
          <p className="muted">¿Qué harías realmente? Sin pensar en lo correcto.</p>
          <div className="card situacion"><p>{d.situacion}</p></div>
          <div className="opciones">
            {d.opciones.map((o) => (
              <button key={o.texto} className="opcion" onClick={() => elegir(o.patron)}>{o.texto}</button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (jugando && fin) {
    const conteo = resp.reduce<Record<string, number>>((acc, p) => ({ ...acc, [p]: (acc[p] ?? 0) + 1 }), {});
    const top = Object.entries(conteo).sort((a, b) => b[1] - a[1])[0][0] as Patron;
    const P = PATRONES[top];
    return (
      <div className="pantalla fade centro">
        <div className="resultado" style={{ '--c': P.color } as React.CSSProperties}>
          <span className="big-emoji">{P.emoji}</span>
          <small className="muted">En esta ronda respondiste desde</small>
          <h2>{P.nombre}</h2>
          <p>{P.descripcion}</p>
          <p className="ok">+{XP.dilemaRonda} XP</p>
        </div>
        <button className="btn primario" onClick={empezar}>Jugar otra ronda</button>
        <button className="btn texto" onClick={() => setJugando(false)}>Ver mi perfil de patrones</button>
      </div>
    );
  }

  return (
    <div className="pantalla fade">
      <header><h1>Dilemas</h1><p className="sub">Situaciones reales. Respuestas honestas. Descubre desde dónde reaccionas.</p></header>

      <section className="card hero-dilema">
        <span className="big-emoji">🪞</span>
        <h3>Ronda de {POR_RONDA} situaciones</h3>
        <p className="muted">No hay respuestas buenas o malas, solo patrones que puedes empezar a ver.</p>
        <button className="btn primario" onClick={empezar}>Jugar · +{XP.dilemaRonda} XP</button>
      </section>

      <h2 className="seccion">Tu perfil de patrones</h2>
      <section className="card">
        {total === 0 ? (
          <p className="muted">Juega tu primera ronda para ver tu perfil.</p>
        ) : (
          <>
            {(Object.keys(PATRONES) as Patron[]).map((k) => {
              const P = PATRONES[k];
              const pct = Math.round((s.patrones[k] / total) * 100);
              return (
                <div key={k} className="patron-fila">
                  <span>{P.emoji} {P.nombre}</span>
                  <div className="barra fina flex"><div style={{ width: `${pct}%`, background: P.color }} /></div>
                  <b>{pct}%</b>
                </div>
              );
            })}
            {dominante && <p className="nota">Patrón dominante: <b>{PATRONES[dominante].nombre}</b>. {PATRONES[dominante].descripcion}</p>}
            <small className="muted">{s.rondasDilema} {s.rondasDilema === 1 ? 'ronda jugada' : 'rondas jugadas'}</small>
          </>
        )}
      </section>
    </div>
  );
}
