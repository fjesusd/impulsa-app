import { AREAS, LECCIONES, NIVELES, PATRONES, type Patron } from '../data/content';
import { nivelDe, racha, useApp } from '../store';

export default function Perfil({ cerrar, abrirPremium }: { cerrar: () => void; abrirPremium: () => void }) {
  const { s, cancelarPremium, reiniciar } = useApp();
  const { actual, sig } = nivelDe(s.xp);
  const total = Object.values(s.patrones).reduce((x, y) => x + y, 0);
  const dominante = total ? (Object.entries(s.patrones).sort((a, b) => b[1] - a[1])[0][0] as Patron) : null;
  const retos = Object.keys(s.retosHechos).length;
  const misiones = Object.values(s.misionesHechas).reduce((n, a) => n + a.length, 0);

  const compartir = async () => {
    const texto = `Estoy usando Impulsa para conocerme mejor. Usa mi código ${s.codigoInvita} y empieza tu ascenso.`;
    try {
      if (navigator.share) await navigator.share({ title: 'Impulsa', text: texto });
      else { await navigator.clipboard.writeText(texto); alert('Invitación copiada al portapapeles'); }
    } catch { /* cancelado */ }
  };

  return (
    <div className="pantalla fade">
      <div className="leccion-top">
        <button className="btn icono" onClick={cerrar} aria-label="Volver">←</button>
        <b>Mi perfil</b><span />
      </div>

      <section className="perfil-head">
        <div className="avatar xl">{s.nombre[0]?.toUpperCase()}</div>
        <h2>{s.nombre}</h2>
        <p className="muted">{s.intencion}</p>
        <div className="chips centro">
          {s.areas.map((id) => { const a = AREAS.find((x) => x.id === id)!; return <span key={id} className="chip">{a.emoji} {a.nombre}</span>; })}
        </div>
      </section>

      <div className="stats">
        <div className="card stat"><b>{s.xp}</b><small>XP</small></div>
        <div className="card stat"><b>🔥 {racha(s.diasActivos)}</b><small>Racha</small></div>
        <div className="card stat"><b>{s.diasActivos.length}</b><small>Días activos</small></div>
        <div className="card stat"><b>{retos}</b><small>Retos</small></div>
        <div className="card stat"><b>{misiones}</b><small>Misiones</small></div>
        <div className="card stat"><b>{s.leccionesHechas.length}/{LECCIONES.length}</b><small>Lecciones</small></div>
      </div>

      <h2 className="seccion">Tu ascenso</h2>
      <section className="card ascenso">
        {[...NIVELES].reverse().map((n) => {
          const alcanzado = s.xp >= n.xp;
          return (
            <div key={n.n} className={'escalon' + (alcanzado ? ' on' : '') + (n.n === actual.n ? ' actual' : '')}>
              <span className="nodo">{alcanzado ? '⛰️' : '·'}</span>
              <div><b>{n.n}. {n.nombre}</b><small>{n.n === actual.n ? n.frase : `${n.xp} XP`}</small></div>
            </div>
          );
        })}
        {sig && <small className="muted">Te faltan {sig.xp - s.xp} XP para {sig.nombre}.</small>}
      </section>

      {dominante && (
        <section className="card" style={{ marginTop: 12 }}>
          <small className="muted">Patrón dominante</small>
          <h3>{PATRONES[dominante].emoji} {PATRONES[dominante].nombre}</h3>
          <p className="muted">{PATRONES[dominante].descripcion}</p>
        </section>
      )}

      <h2 className="seccion">Invita y gana</h2>
      <section className="card invita">
        <p>Comparte tu código. Cuando alguien se suscribe con él, recibes una recompensa.</p>
        <div className="codigo">{s.codigoInvita}</div>
        <button className="btn secundario" onClick={compartir}>Compartir invitación</button>
      </section>

      <h2 className="seccion">Suscripción</h2>
      <section className="card">
        {s.premium ? (
          <>
            <p>✨ Premium {s.premium === 'anual' ? 'anual' : 'semanal'} activo <span className="tag">Demo</span></p>
            <button className="btn texto" onClick={cancelarPremium}>Cancelar suscripción</button>
          </>
        ) : (
          <>
            <p className="muted">Desbloquea todas las rutas y lecciones.</p>
            <button className="btn primario" onClick={abrirPremium}>Ver Premium</button>
          </>
        )}
      </section>

      <button className="btn texto peligro" onClick={() => confirm('Esto borra todo tu progreso. ¿Continuar?') && reiniciar()}>
        Borrar mis datos y empezar de cero
      </button>
    </div>
  );
}
