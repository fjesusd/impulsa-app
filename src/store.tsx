import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  CREENCIAS, MISIONES, NIVELES, PUBLICACIONES_SEMILLA, XP,
  type AreaId, type Patron, type Publicacion,
} from './data/content';

export interface EntradaDiario {
  id: string;
  fecha: string; // ISO
  animo: string;
  prompt: string;
  texto: string;
  origen: 'diario' | 'reto';
}

export interface Estado {
  version: 1;
  nombre: string;
  areas: AreaId[];
  intencion: string;
  onboarded: boolean;
  xp: number;
  diasActivos: string[]; // YYYY-MM-DD
  retosHechos: Record<string, boolean>; // fecha -> hecho
  misionesHechas: Record<string, string[]>; // fecha -> ids
  leccionesHechas: string[];
  patrones: Record<Patron, number>;
  rondasDilema: number;
  diario: EntradaDiario[];
  publicaciones: Publicacion[];
  impulsados: string[]; // ids de publicaciones
  impulsosDados: number;
  premium: false | 'semanal' | 'anual';
  codigoInvita: string;
}

const CLAVE = 'impulsa:estado:v1';

function codigoAleatorio() {
  return 'IMP-' + Math.random().toString(36).slice(2, 7).toUpperCase();
}

const inicial = (): Estado => ({
  version: 1,
  nombre: '',
  areas: [],
  intencion: '',
  onboarded: false,
  xp: 0,
  diasActivos: [],
  retosHechos: {},
  misionesHechas: {},
  leccionesHechas: [],
  patrones: { complacer: 0, controlar: 0, evitar: 0, consciente: 0 },
  rondasDilema: 0,
  diario: [],
  publicaciones: PUBLICACIONES_SEMILLA,
  impulsados: [],
  impulsosDados: 0,
  premium: false,
  codigoInvita: codigoAleatorio(),
});

function cargar(): Estado {
  try {
    const raw = localStorage.getItem(CLAVE);
    if (raw) return { ...inicial(), ...JSON.parse(raw) };
  } catch { /* almacenamiento no disponible */ }
  return inicial();
}

// ---------- utilidades de fecha ----------
export function hoyClave(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function diaDelAnio(d = new Date()) {
  const inicio = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d.getTime() - inicio.getTime()) / 86400000);
}

export function retoDeHoy() {
  return CREENCIAS[(diaDelAnio() + new Date().getFullYear()) % CREENCIAS.length];
}

export function misionesDeHoy() {
  const base = diaDelAnio() * 3;
  const n = MISIONES.length;
  const ids = new Set<number>();
  let k = 0;
  while (ids.size < 3) { ids.add((base + k * 5) % n); k++; }
  return [...ids].map((i) => MISIONES[i]);
}

export function racha(dias: string[]) {
  const set = new Set(dias);
  const d = new Date();
  // si hoy no hay actividad, la racha cuenta desde ayer
  if (!set.has(hoyClave(d))) d.setDate(d.getDate() - 1);
  let r = 0;
  while (set.has(hoyClave(d))) { r++; d.setDate(d.getDate() - 1); }
  return r;
}

export function nivelDe(xp: number) {
  let actual = NIVELES[0];
  for (const n of NIVELES) if (xp >= n.xp) actual = n;
  const sig = NIVELES.find((n) => n.xp > xp) ?? null;
  const progreso = sig ? (xp - actual.xp) / (sig.xp - actual.xp) : 1;
  return { actual, sig, progreso };
}

// ---------- contexto ----------
interface Ctx {
  s: Estado;
  toast: string | null;
  completarOnboarding: (nombre: string, areas: AreaId[], intencion: string) => void;
  completarReto: (reflexion: string) => void;
  alternarMision: (id: string) => void;
  terminarRondaDilema: (resp: Patron[]) => void;
  completarLeccion: (id: string) => void;
  agregarDiario: (e: Omit<EntradaDiario, 'id' | 'fecha' | 'origen'>) => void;
  borrarDiario: (id: string) => void;
  publicar: (texto: string) => void;
  impulsar: (id: string) => void;
  activarPremium: (plan: 'semanal' | 'anual') => void;
  cancelarPremium: () => void;
  reiniciar: () => void;
}

const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<Estado>(cargar);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try { localStorage.setItem(CLAVE, JSON.stringify(s)); } catch { /* ignorar */ }
  }, [s]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const api = useMemo<Ctx>(() => {
    const ganar = (prev: Estado, xp: number): Estado => {
      const hoy = hoyClave();
      const nivelAntes = nivelDe(prev.xp).actual.n;
      const nuevoXp = prev.xp + xp;
      const nivelDespues = nivelDe(nuevoXp).actual;
      if (nivelDespues.n > nivelAntes) setToast(`⛰️ ¡Subiste a ${nivelDespues.nombre}!`);
      else if (xp > 0) setToast(`+${xp} XP`);
      return {
        ...prev,
        xp: nuevoXp,
        diasActivos: prev.diasActivos.includes(hoy) ? prev.diasActivos : [...prev.diasActivos, hoy],
      };
    };

    return {
      s,
      toast,
      completarOnboarding: (nombre, areas, intencion) =>
        setS((p) => ({ ...p, nombre, areas, intencion, onboarded: true })),
      completarReto: (reflexion) =>
        setS((p) => {
          const hoy = hoyClave();
          if (p.retosHechos[hoy]) return p;
          const reto = retoDeHoy();
          const entrada: EntradaDiario = {
            id: crypto.randomUUID(), fecha: new Date().toISOString(), animo: 'neutral',
            prompt: `Reto: “${reto.creencia}”`, texto: reflexion || '(Lo cuestioné en silencio)', origen: 'reto',
          };
          return ganar({ ...p, retosHechos: { ...p.retosHechos, [hoy]: true }, diario: [entrada, ...p.diario] }, XP.reto);
        }),
      alternarMision: (id) =>
        setS((p) => {
          const hoy = hoyClave();
          const hechas = p.misionesHechas[hoy] ?? [];
          if (hechas.includes(id)) {
            return { ...p, xp: Math.max(0, p.xp - XP.mision), misionesHechas: { ...p.misionesHechas, [hoy]: hechas.filter((x) => x !== id) } };
          }
          return ganar({ ...p, misionesHechas: { ...p.misionesHechas, [hoy]: [...hechas, id] } }, XP.mision);
        }),
      terminarRondaDilema: (resp) =>
        setS((p) => {
          const patrones = { ...p.patrones };
          resp.forEach((r) => { patrones[r]++; });
          return ganar({ ...p, patrones, rondasDilema: p.rondasDilema + 1 }, XP.dilemaRonda);
        }),
      completarLeccion: (id) =>
        setS((p) => (p.leccionesHechas.includes(id) ? p : ganar({ ...p, leccionesHechas: [...p.leccionesHechas, id] }, XP.leccion))),
      agregarDiario: (e) =>
        setS((p) => ganar({ ...p, diario: [{ ...e, id: crypto.randomUUID(), fecha: new Date().toISOString(), origen: 'diario' }, ...p.diario] }, XP.diario)),
      borrarDiario: (id) => setS((p) => ({ ...p, diario: p.diario.filter((e) => e.id !== id) })),
      publicar: (texto) =>
        setS((p) => {
          const n = nivelDe(p.xp).actual.n;
          const pub: Publicacion = { id: crypto.randomUUID(), autor: `${p.nombre || 'Tú'} · Nivel ${n}`, texto, impulsos: 0, fecha: new Date().toISOString(), mia: true };
          return ganar({ ...p, publicaciones: [pub, ...p.publicaciones] }, XP.publicar);
        }),
      impulsar: (id) =>
        setS((p) => {
          if (p.impulsados.includes(id)) return p;
          return ganar({
            ...p,
            impulsados: [...p.impulsados, id],
            impulsosDados: p.impulsosDados + 1,
            publicaciones: p.publicaciones.map((x) => (x.id === id ? { ...x, impulsos: x.impulsos + 1 } : x)),
          }, XP.impulsar);
        }),
      activarPremium: (plan) => { setS((p) => ({ ...p, premium: plan })); setToast('✨ Premium activado (modo demo)'); },
      cancelarPremium: () => setS((p) => ({ ...p, premium: false })),
      reiniciar: () => { try { localStorage.removeItem(CLAVE); } catch { /* */ } setS(inicial()); },
    };
  }, [s, toast]);

  return <AppCtx.Provider value={api}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp fuera de AppProvider');
  return c;
}
