import { useState } from 'react';
import { ESTADOS_ANIMO, PROMPTS_DIARIO, XP } from '../data/content';
import { useApp } from '../store';

export default function Diario() {
  const { s, agregarDiario, borrarDiario } = useApp();
  const [escribiendo, setEscribiendo] = useState(false);
  const [animo, setAnimo] = useState<string>('bien');
  const [promptIdx, setPromptIdx] = useState(new Date().getDate() % PROMPTS_DIARIO.length);
  const [texto, setTexto] = useState('');

  const guardar = () => {
    agregarDiario({ animo, prompt: PROMPTS_DIARIO[promptIdx], texto: texto.trim() });
    setTexto(''); setEscribiendo(false);
  };

  return (
    <div className="pantalla fade">
      <header className="fila">
        <div><h1>Diario</h1><p className="sub">Tu bitácora privada. Solo vive en este dispositivo.</p></div>
      </header>

      {!escribiendo ? (
        <button className="card nueva-entrada" onClick={() => setEscribiendo(true)}>
          <span>✍️</span>
          <div><b>Nueva entrada</b><small className="muted">{PROMPTS_DIARIO[promptIdx]}</small></div>
          <span className="pill">+{XP.diario}</span>
        </button>
      ) : (
        <section className="card fade editor">
          <small className="muted">¿Cómo te sientes?</small>
          <div className="animos">
            {ESTADOS_ANIMO.map((e) => (
              <button key={e.id} className={'animo' + (animo === e.id ? ' sel' : '')} onClick={() => setAnimo(e.id)} title={e.nombre}>
                <span>{e.emoji}</span><small>{e.nombre}</small>
              </button>
            ))}
          </div>
          <div className="fila">
            <p className="pregunta">{PROMPTS_DIARIO[promptIdx]}</p>
            <button className="btn icono" aria-label="Otra pregunta" onClick={() => setPromptIdx((promptIdx + 1) % PROMPTS_DIARIO.length)}>↻</button>
          </div>
          <textarea className="input" rows={6} autoFocus placeholder="Escribe sin filtro…" value={texto} onChange={(e) => setTexto(e.target.value)} />
          <div className="fila gap">
            <button className="btn secundario" onClick={() => setEscribiendo(false)}>Cancelar</button>
            <button className="btn primario" disabled={!texto.trim()} onClick={guardar}>Guardar</button>
          </div>
        </section>
      )}

      <h2 className="seccion">Entradas <small className="muted">{s.diario.length}</small></h2>
      {s.diario.length === 0 && <p className="muted vacio">Aún no hay entradas. Lo que escribas aquí, y tus reflexiones de los retos, aparecerán en esta lista.</p>}
      <div className="entradas">
        {s.diario.map((e) => {
          const a = ESTADOS_ANIMO.find((x) => x.id === e.animo);
          return (
            <article key={e.id} className="card entrada">
              <div className="fila">
                <small className="muted">
                  {a?.emoji} {new Date(e.fecha).toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' })}
                  {e.origen === 'reto' && <span className="tag">Reto</span>}
                </small>
                <button className="btn icono peq" aria-label="Borrar entrada" onClick={() => confirm('¿Borrar esta entrada?') && borrarDiario(e.id)}>🗑</button>
              </div>
              <p className="prompt">{e.prompt}</p>
              <p>{e.texto}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
