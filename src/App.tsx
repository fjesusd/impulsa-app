import { useState } from 'react';
import { AppProvider, useApp } from './store';
import Onboarding from './screens/Onboarding';
import Hoy from './screens/Hoy';
import Rutas from './screens/Rutas';
import Dilemas from './screens/Dilemas';
import Diario from './screens/Diario';
import Comunidad from './screens/Comunidad';
import Perfil from './screens/Perfil';
import Premium from './screens/Premium';

export type Tab = 'hoy' | 'rutas' | 'dilemas' | 'diario' | 'comunidad' | 'perfil';

const TABS: { id: Exclude<Tab, 'perfil'>; icono: string; nombre: string }[] = [
  { id: 'hoy', icono: '☀️', nombre: 'Hoy' },
  { id: 'rutas', icono: '🧭', nombre: 'Rutas' },
  { id: 'dilemas', icono: '🪞', nombre: 'Dilemas' },
  { id: 'diario', icono: '📓', nombre: 'Diario' },
  { id: 'comunidad', icono: '⚡', nombre: 'Comunidad' },
];

function Shell() {
  const { s, toast } = useApp();
  const [tab, setTab] = useState<Tab>('hoy');
  const [premium, setPremium] = useState(false);

  if (!s.onboarded) return <div className="app"><Onboarding /></div>;

  const ir = (t: Tab) => { setTab(t); window.scrollTo(0, 0); };

  return (
    <div className="app">
      {tab !== 'perfil' && (
        <button className="avatar-btn" onClick={() => ir('perfil')} aria-label="Mi perfil">
          {s.nombre[0]?.toUpperCase()}
        </button>
      )}
      <main>
        {tab === 'hoy' && <Hoy ir={ir} />}
        {tab === 'rutas' && <Rutas abrirPremium={() => setPremium(true)} />}
        {tab === 'dilemas' && <Dilemas />}
        {tab === 'diario' && <Diario />}
        {tab === 'comunidad' && <Comunidad />}
        {tab === 'perfil' && <Perfil cerrar={() => ir('hoy')} abrirPremium={() => setPremium(true)} />}
      </main>
      <nav className="tabbar">
        {TABS.map((t) => (
          <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => ir(t.id)}>
            <span>{t.icono}</span><small>{t.nombre}</small>
          </button>
        ))}
      </nav>
      {premium && <Premium cerrar={() => setPremium(false)} />}
      {toast && <div className="toast" key={toast}>{toast}</div>}
    </div>
  );
}

export default function App() {
  return <AppProvider><Shell /></AppProvider>;
}
