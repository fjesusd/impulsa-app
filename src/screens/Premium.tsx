import { useState } from 'react';
import { useApp } from '../store';

const PLANES = [
  { id: 'anual' as const, nombre: 'Anual', precio: '$1,199', periodo: '/año', detalle: 'Equivale a $23 a la semana', badge: 'Ahorra 70%' },
  { id: 'semanal' as const, nombre: 'Semanal', precio: '$79', periodo: '/semana', detalle: 'Cancela cuando quieras' },
];

export default function Premium({ cerrar }: { cerrar: () => void }) {
  const { activarPremium } = useApp();
  const [plan, setPlan] = useState<'anual' | 'semanal'>('anual');

  return (
    <div className="modal" onClick={cerrar}>
      <div className="hoja fade" onClick={(e) => e.stopPropagation()}>
        <button className="btn icono cerrar" onClick={cerrar} aria-label="Cerrar">✕</button>
        <span className="big-emoji">✨</span>
        <h2>Impulsa Premium</h2>
        <p className="muted">Llega más alto, más rápido.</p>
        <ul className="beneficios">
          <li>🔓 Todas las lecciones de las 4 rutas</li>
          <li>🪞 Dilemas ilimitados y perfil de patrones completo</li>
          <li>📈 Estadísticas de tu evolución</li>
          <li>🎁 Recompensas por invitar</li>
        </ul>
        <div className="planes">
          {PLANES.map((p) => (
            <button key={p.id} className={'plan' + (plan === p.id ? ' sel' : '')} onClick={() => setPlan(p.id)}>
              {p.badge && <span className="badge">{p.badge}</span>}
              <b>{p.nombre}</b>
              <span className="precio">{p.precio}<small>{p.periodo}</small></span>
              <small className="muted">{p.detalle}</small>
            </button>
          ))}
        </div>
        <button className="btn primario" onClick={() => { activarPremium(plan); cerrar(); }}>Continuar</button>
        <small className="muted legal">Modo demo: no se realiza ningún cobro. Precios en MXN de ejemplo; los reales se configuran en App Store / Google Play.</small>
      </div>
    </div>
  );
}
