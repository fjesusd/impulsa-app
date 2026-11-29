import { useState } from 'react';
import { RANKING_SEMILLA, XP } from '../data/content';
import { useApp } from '../store';

function hace(iso: string) {
  const min = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (min < 60) return `hace ${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `hace ${h} h`;
  return `hace ${Math.round(h / 24)} d`;
}

export default function Comunidad() {
  const { s, publicar, impulsar } = useApp();
  const [vista, setVista] = useState<'muro' | 'ranking'>('muro');
  const [texto, setTexto] = useState('');

  const ranking = [...RANKING_SEMILLA, { nombre: `${s.nombre} (tú)`, impulsos: s.impulsosDados, yo: true }]
    .sort((a, b) => b.impulsos - a.impulsos);

  return (
    <div className="pantalla fade">
      <header><h1>Comunidad</h1><p className="sub">Comparte lo que descubres. Impulsa a quien va en el mismo camino.</p></header>

      <div className="segmento">
        <button className={vista === 'muro' ? 'sel' : ''} onClick={() => setVista('muro')}>Muro</button>
        <button className={vista === 'ranking' ? 'sel' : ''} onClick={() => setVista('ranking')}>Ranking</button>
      </div>

      {vista === 'muro' ? (
        <>
          <section className="card publicar">
            <textarea className="input" rows={2} maxLength={280} placeholder="¿Qué descubriste hoy?" value={texto} onChange={(e) => setTexto(e.target.value)} />
            <div className="fila">
              <small className="muted">{texto.length}/280</small>
              <button className="btn primario peq" disabled={!texto.trim()} onClick={() => { publicar(texto.trim()); setTexto(''); }}>
                Publicar · +{XP.publicar}
              </button>
            </div>
          </section>
          <div className="entradas">
            {s.publicaciones.map((p) => {
              const ya = s.impulsados.includes(p.id);
              return (
                <article key={p.id} className={'card post' + (p.mia ? ' mia' : '')}>
                  <div className="fila">
                    <div className="autor"><span className="avatar">{p.autor[0]}</span><b>{p.autor}</b></div>
                    <small className="muted">{hace(p.fecha)}</small>
                  </div>
                  <p>{p.texto}</p>
                  <button className={'impulso' + (ya ? ' on' : '')} disabled={ya || p.mia} onClick={() => impulsar(p.id)}>
                    ⚡ {p.impulsos} {ya ? 'Impulsado' : 'Impulsar'}
                  </button>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        <section className="card">
          <p className="muted">Quién ha dado más impulsos a otros esta semana.</p>
          <ol className="ranking">
            {ranking.map((r, i) => (
              <li key={r.nombre} className={'yo' in r ? 'yo' : ''}>
                <span className="pos">{i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span>
                <span className="nom">{r.nombre}</span>
                <b>⚡ {r.impulsos}</b>
              </li>
            ))}
          </ol>
          <small className="muted">Las publicaciones y el ranking de otros usuarios son contenido de ejemplo hasta conectar un backend.</small>
        </section>
      )}
    </div>
  );
}
