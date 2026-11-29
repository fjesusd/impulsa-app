import { useState } from 'react';
import { AREAS, XP } from '../data/content';
import { hoyClave, misionesDeHoy, nivelDe, racha, retoDeHoy, useApp } from '../store';
import type { Tab } from '../App';

function saludo() {
  const h = new Date().getHours();
  if (h < 12) return 'Buenos días';
  if (h < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

export default function Hoy({ ir }: { ir: (t: Tab) => void }) {
  const { s, completarReto, alternarMision } = useApp();
  const [abierto, setAbierto] = useState(false);
  const [reflexion, setReflexion] = useState('');

  const hoy = hoyClave();
  const reto = retoDeHoy();
  const area = AREAS.find((a) => a.id === reto.area)!;
  const retoHecho = !!s.retosHechos[hoy];
  const misiones = misionesDeHoy();
  const hechas = s.misionesHechas[hoy] ?? [];
  const { actual, sig, progreso } = nivelDe(s.xp);
  const r = racha(s.diasActivos);

  // últimos 7 días para la tira de racha
  const semana = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return { k: hoyClave(d), l: d.toLocaleDateString('es-MX', { weekday: 'narrow' }) };
  });

  return (
    <div className="pantalla fade">
      <header className="hola">
        <p className="sub">{saludo()},</p>
        <h1>{s.nombre} 👋</h1>
      </header>

      <section className="card nivel-card" onClick={() => ir('perfil')}>
        <div className="fila">
          <div>
            <small className="muted">Nivel {actual.n}</small>
            <h3>⛰️ {actual.nombre}</h3>
          </div>
          <div className="racha"><span>🔥</span><b>{r}</b><small>{r === 1 ? 'día' : 'días'}</small></div>
        </div>
        <div className="barra"><div style={{ width: `${progreso * 100}%` }} /></div>
        <small className="muted">{sig ? `${s.xp} / ${sig.xp} XP para ${sig.nombre}` : `${s.xp} XP · Nivel máximo`}</small>
        <div className="semana">
          {semana.map((d) => (
            <div key={d.k} className={'dia' + (s.diasActivos.includes(d.k) ? ' on' : '') + (d.k === hoy ? ' hoy' : '')}>
              <span>{d.l}</span>
            </div>
          ))}
        </div>
      </section>

      <h2 className="seccion">Reto mental de hoy</h2>
      <section className={'card reto' + (retoHecho ? ' hecho' : '')} style={{ '--c': area.color } as React.CSSProperties}>
        <span className="etiqueta">{area.emoji} {area.nombre}</span>
        <p className="creencia">“{reto.creencia}”</p>
        {!abierto && !retoHecho && (
          <button className="btn primario" onClick={() => setAbierto(true)}>Cuestionar esta creencia</button>
        )}
        {(abierto || retoHecho) && (
          <div className="fade">
            <div className="nueva-mirada">
              <small>Otra forma de verlo</small>
              <p>{reto.nuevaMirada}</p>
            </div>
            <p className="pregunta">🤔 {reto.pregunta}</p>
            {!retoHecho ? (
              <>
                <textarea className="input" rows={3} placeholder="Escribe lo que descubres (opcional)…"
                  value={reflexion} onChange={(e) => setReflexion(e.target.value)} />
                <button className="btn primario" onClick={() => completarReto(reflexion.trim())}>
                  Lo cuestioné · +{XP.reto} XP
                </button>
              </>
            ) : (
              <p className="ok">✓ Reto completado. Vuelve mañana por una nueva idea.</p>
            )}
          </div>
        )}
      </section>

      <h2 className="seccion">Misiones del día <small className="muted">{hechas.length}/3</small></h2>
      <section className="card lista-misiones">
        {misiones.map((m) => {
          const a = AREAS.find((x) => x.id === m.area)!;
          const ok = hechas.includes(m.id);
          return (
            <button key={m.id} className={'mision' + (ok ? ' ok' : '')} onClick={() => alternarMision(m.id)}>
              <span className="check">{ok ? '✓' : ''}</span>
              <span className="txt">{m.texto}</span>
              <span className="pill" style={{ color: a.color }}>{a.emoji} +{XP.mision}</span>
            </button>
          );
        })}
      </section>

      <div className="atajos">
        <button className="card atajo" onClick={() => ir('dilemas')}>
          <span>🪞</span><b>Dilemas</b><small>Descubre tu patrón</small>
        </button>
        <button className="card atajo" onClick={() => ir('diario')}>
          <span>📓</span><b>Diario</b><small>Registra lo que ves</small>
        </button>
      </div>
    </div>
  );
}
