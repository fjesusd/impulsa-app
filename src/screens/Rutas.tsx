import { useState } from 'react';
import { AREAS, LECCIONES, XP, type AreaId, type Leccion } from '../data/content';
import { useApp } from '../store';

export default function Rutas({ abrirPremium }: { abrirPremium: () => void }) {
  const { s, completarLeccion } = useApp();
  const [area, setArea] = useState<AreaId>(s.areas[0] ?? 'mente');
  const [leccion, setLeccion] = useState<Leccion | null>(null);

  if (leccion) return <VistaLeccion l={leccion} cerrar={() => setLeccion(null)} completar={completarLeccion} hecha={s.leccionesHechas.includes(leccion.id)} />;

  const a = AREAS.find((x) => x.id === area)!;
  const lista = LECCIONES.filter((l) => l.area === area);
  const hechas = lista.filter((l) => s.leccionesHechas.includes(l.id)).length;

  return (
    <div className="pantalla fade">
      <header><h1>Rutas</h1><p className="sub">Lecciones de 3 a 5 minutos. Lo que no te enseñaron en la escuela.</p></header>

      <div className="chips scroll">
        {AREAS.map((x) => (
          <button key={x.id} className={'chip' + (x.id === area ? ' sel' : '')} onClick={() => setArea(x.id)}>
            {x.emoji} {x.nombre}
          </button>
        ))}
      </div>

      <section className="card ruta-head" style={{ '--c': a.color } as React.CSSProperties}>
        <span className="area-emoji grande">{a.emoji}</span>
        <div>
          <h3>{a.nombre}</h3>
          <p className="muted">{a.descripcion}</p>
          <div className="barra fina"><div style={{ width: `${(hechas / lista.length) * 100}%` }} /></div>
          <small className="muted">{hechas} de {lista.length} lecciones</small>
        </div>
      </section>

      <div className="camino">
        {lista.map((l, i) => {
          const hecha = s.leccionesHechas.includes(l.id);
          const bloqueada = l.premium && !s.premium;
          return (
            <button key={l.id} className={'paso-camino' + (hecha ? ' hecha' : '') + (bloqueada ? ' bloq' : '')}
              onClick={() => (bloqueada ? abrirPremium() : setLeccion(l))}>
              <span className="nodo" style={{ background: hecha ? a.color : undefined }}>{hecha ? '✓' : bloqueada ? '🔒' : i + 1}</span>
              <span className="info">
                <b>{l.titulo}</b>
                <small>{l.minutos} min · +{XP.leccion} XP{l.premium ? ' · Premium' : ''}</small>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function VistaLeccion({ l, cerrar, completar, hecha }: { l: Leccion; cerrar: () => void; completar: (id: string) => void; hecha: boolean }) {
  const [paso, setPaso] = useState(0);
  const [elegida, setElegida] = useState<number | null>(null);
  const a = AREAS.find((x) => x.id === l.area)!;
  const total = l.cuerpo.length + 2; // párrafos + idea + quiz

  return (
    <div className="pantalla leccion fade" style={{ '--c': a.color } as React.CSSProperties}>
      <div className="leccion-top">
        <button className="btn icono" onClick={cerrar} aria-label="Cerrar">✕</button>
        <div className="barra fina flex"><div style={{ width: `${((paso + 1) / total) * 100}%` }} /></div>
      </div>
      <small className="etiqueta">{a.emoji} {a.nombre}</small>
      <h2>{l.titulo}</h2>

      {paso < l.cuerpo.length && (
        <div key={paso} className="fade leccion-cuerpo">
          <p>{l.cuerpo[paso]}</p>
          <button className="btn primario" onClick={() => setPaso(paso + 1)}>Siguiente</button>
        </div>
      )}

      {paso === l.cuerpo.length && (
        <div className="fade leccion-cuerpo">
          <div className="idea-clave"><small>Idea clave</small><p>{l.idea}</p></div>
          <button className="btn primario" onClick={() => setPaso(paso + 1)}>Pon a prueba lo aprendido</button>
        </div>
      )}

      {paso === l.cuerpo.length + 1 && (
        <div className="fade leccion-cuerpo">
          <p className="pregunta">{l.quiz.pregunta}</p>
          <div className="opciones">
            {l.quiz.opciones.map((o, i) => {
              let cls = 'opcion';
              if (elegida !== null) {
                if (i === l.quiz.correcta) cls += ' correcta';
                else if (i === elegida) cls += ' incorrecta';
              }
              return <button key={o} className={cls} disabled={elegida !== null} onClick={() => setElegida(i)}>{o}</button>;
            })}
          </div>
          {elegida !== null && (
            <div className="fade">
              <p className={elegida === l.quiz.correcta ? 'ok' : 'warn'}>
                {elegida === l.quiz.correcta ? '¡Exacto!' : 'Casi. Revisa la respuesta resaltada.'}
              </p>
              <button className="btn primario" onClick={() => { if (!hecha) completar(l.id); cerrar(); }}>
                {hecha ? 'Volver' : `Terminar lección · +${XP.leccion} XP`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
