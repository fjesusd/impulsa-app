import { useState } from 'react';
import { AREAS, type AreaId } from '../data/content';
import { useApp } from '../store';

const INTENCIONES = [
  'Entenderme mejor',
  'Romper patrones que me frenan',
  'Mejorar mi relación con el dinero',
  'Encontrar dirección',
  'Gestionar mejor mis emociones',
];

export default function Onboarding() {
  const { completarOnboarding } = useApp();
  const [paso, setPaso] = useState(0);
  const [nombre, setNombre] = useState('');
  const [areas, setAreas] = useState<AreaId[]>([]);
  const [intencion, setIntencion] = useState('');

  const toggle = (id: AreaId) =>
    setAreas((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  return (
    <div className="onb">
      <div className="onb-dots">
        {[0, 1, 2, 3].map((i) => <span key={i} className={i <= paso ? 'on' : ''} />)}
      </div>

      {paso === 0 && (
        <div className="onb-paso fade">
          <div className="onb-logo">⛰️</div>
          <h1>Impulsa</h1>
          <p className="lead">Conócete jugando. Un reto al día para cuestionar lo que dabas por cierto.</p>
          <ul className="onb-lista">
            <li><b>🔓 Reto mental diario</b><span>Una creencia nueva para desmontar cada día.</span></li>
            <li><b>🎯 Misiones</b><span>Tres acciones pequeñas que cambian cada día.</span></li>
            <li><b>🪞 Dilemas</b><span>Situaciones reales que revelan tus patrones.</span></li>
            <li><b>⛰️ Ascenso</b><span>Gana XP y sube de nivel de consciencia.</span></li>
          </ul>
          <button className="btn primario" onClick={() => setPaso(1)}>Empezar</button>
        </div>
      )}

      {paso === 1 && (
        <div className="onb-paso fade">
          <h2>¿Cómo te llamamos?</h2>
          <p className="sub">Así te hablaremos dentro de la app.</p>
          <input className="input" autoFocus placeholder="Tu nombre" value={nombre} maxLength={24}
            onChange={(e) => setNombre(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && nombre.trim() && setPaso(2)} />
          <button className="btn primario" disabled={!nombre.trim()} onClick={() => setPaso(2)}>Continuar</button>
        </div>
      )}

      {paso === 2 && (
        <div className="onb-paso fade">
          <h2>¿Qué quieres explorar?</h2>
          <p className="sub">Elige una o varias áreas. Puedes cambiarlas después.</p>
          <div className="grid-areas">
            {AREAS.map((a) => (
              <button key={a.id} className={'area-card' + (areas.includes(a.id) ? ' sel' : '')}
                style={{ '--c': a.color } as React.CSSProperties} onClick={() => toggle(a.id)}>
                <span className="area-emoji">{a.emoji}</span>
                <b>{a.nombre}</b>
                <small>{a.descripcion}</small>
              </button>
            ))}
          </div>
          <button className="btn primario" disabled={!areas.length} onClick={() => setPaso(3)}>Continuar</button>
        </div>
      )}

      {paso === 3 && (
        <div className="onb-paso fade">
          <h2>¿Qué te trae aquí, {nombre.trim()}?</h2>
          <p className="sub">Tu intención guía tus retos.</p>
          <div className="chips col">
            {INTENCIONES.map((i) => (
              <button key={i} className={'chip grande' + (intencion === i ? ' sel' : '')} onClick={() => setIntencion(i)}>{i}</button>
            ))}
          </div>
          <button className="btn primario" disabled={!intencion}
            onClick={() => completarOnboarding(nombre.trim(), areas, intencion)}>Comenzar mi ascenso</button>
        </div>
      )}

      {paso > 0 && <button className="btn texto" onClick={() => setPaso(paso - 1)}>Atrás</button>}
    </div>
  );
}
