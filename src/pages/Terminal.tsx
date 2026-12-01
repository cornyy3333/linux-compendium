import { useEffect, useRef, useState, type KeyboardEvent, type FormEvent } from 'react';
import { CheckCircle2, Circle, RotateCcw, SquareTerminal } from 'lucide-react';
import { completions, promptFor, runLine, simProfiles, startSimulation, taskStatus } from '../data/shell';
import { useStore } from '../state';
import { PageHeading } from '../components/ui';

type Line = { command?: string; prompt?: string; output?: string; error?: boolean };
const welcome: Line = { output: 'Linux-Übungsterminal · Tippe help für eine Befehlsübersicht.' };

export default function Terminal() {
  const { recordActivity } = useStore();
  const [scheme, setScheme] = useState(() => {
    try { return localStorage.getItem('linux-compendium-terminal-theme') || 'default'; }
    catch { return 'default'; }
  });
  const [state, setState] = useState(startSimulation);
  const [lines, setLines] = useState<Line[]>([welcome]);
  const [value, setValue] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [draft, setDraft] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const tasks = taskStatus(state);
  const prompt = promptFor(state);

  useEffect(() => {
    if (view.current) view.current.scrollTop = view.current.scrollHeight;
  }, [lines]);

  function execute(event: FormEvent) {
    event.preventDefault();
    const command = value.trim();
    if (!command) return;
    const result = runLine(state, command);
    setState(result.state);
    if (result.command) {
      recordActivity('commands', result.command);
      recordActivity('terminal-tasks', ...taskStatus(result.state).filter(task => task.done).map(task => task.id));
    }
    setLines(previous => result.clear ? [] : [...previous, { prompt, command, output: result.output, error: result.error }].slice(-240));
    setValue('');
    setHistoryIndex(-1);
    setDraft('');
  }

  function reset(profileId = state.profile.id) {
    setState(startSimulation(simProfiles.find(p => p.id === profileId) || simProfiles[0]));
    setLines([welcome]);
    setValue('');
    setHistoryIndex(-1);
    setDraft('');
  }

  function handleKeys(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowUp' && state.history.length) {
      event.preventDefault();
      if (historyIndex === -1) setDraft(value);
      const index = Math.max(0, historyIndex === -1 ? state.history.length - 1 : historyIndex - 1);
      setHistoryIndex(index);
      setValue(state.history[index]);
    } else if (event.key === 'ArrowDown' && historyIndex !== -1) {
      event.preventDefault();
      const index = historyIndex + 1;
      const atEnd = index >= state.history.length;
      setHistoryIndex(atEnd ? -1 : index);
      setValue(atEnd ? draft : state.history[index]);
    } else if (event.key === 'Tab' && !event.shiftKey && !!value.trim()) {
      const result = completions(state, value);
      if (!result.items.length) return;
      event.preventDefault();
      if (result.items.length === 1) setValue(result.prefix + result.items[0] + (result.items[0].endsWith('/') ? '' : ' '));
      else {
        let common = result.items[0];
        while (common && !result.items.every(item => item.startsWith(common))) common = common.slice(0, -1);
        if (result.prefix.length + common.length > value.length) setValue(result.prefix + common);
        else setLines(previous => [...previous, { output: result.items.join('  ') }].slice(-240));
      }
    } else if (event.key === 'Escape') {
      event.currentTarget.blur();
    } else if (event.ctrlKey && event.key.toLowerCase() === 'l') {
      event.preventDefault();
      setLines([]);
    }
  }

  return <>
    <PageHeading title="Terminal Playground" description="Übe Linux-Befehle mit einem virtuellen Dateisystem. Eingaben bleiben im Übungsterminal deines Browsers." />
    <div className="filters sim-controls">
      <label className="field !grow-0">Color scheme<select value={scheme} onChange={event => {
        const next = event.target.value;
        setScheme(next);
        try { localStorage.setItem('linux-compendium-terminal-theme', next); } catch { /* unavailable */ }
      }}>
        <option value="default">Default</option><option value="amber">Amber</option><option value="paper">Paper</option>
      </select></label>
      <label className="field !grow-0">Distributionsprofil<select value={state.profile.id} onChange={event => reset(event.target.value)}>
        {simProfiles.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select></label>
      <button type="button" className="button button-secondary" onClick={() => reset()}><RotateCcw size={15} />Simulation zurücksetzen</button>
    </div>
    <div className="sim-layout">
      <div>
        <div className="sim-window" data-scheme={scheme}>
          <div className="terminal-bar"><div className="window-dots" aria-hidden="true"><i /><i /><i /></div><span>{state.profile.name} · Bash</span><SquareTerminal size={14} /></div>
          <div className="sim-content" ref={view} onClick={() => { if (!window.getSelection()?.toString()) input.current?.focus(); }}>
            <div role="log" aria-label="Terminalausgabe" aria-live="polite">
              {lines.map((line, i) => <div key={i}>
                {line.command && <pre><span className="sim-prompt">{line.prompt}</span> {line.command}</pre>}
                {line.output && <pre className={line.error ? 'sim-error' : ''}>{line.output}</pre>}
              </div>)}
            </div>
            <form onSubmit={execute}>
              <label className="sim-prompt" htmlFor="sim-input">{prompt}</label>
              <input id="sim-input" aria-label="Terminalbefehl" ref={input} spellCheck={false} autoComplete="off" autoCapitalize="off" value={value} onChange={event => setValue(event.target.value)} onKeyDown={handleKeys} />
              <button className="sr-only" type="submit">Befehl ausführen</button>
            </form>
          </div>
        </div>
        <p className="terminal-help"><kbd>Tab</kbd> vervollständigt, <kbd>↑</kbd> <kbd>↓</kbd> öffnen den Verlauf, <kbd>Esc</kbd> verlässt das Eingabefeld. Ein Profilwechsel setzt das Übungssystem zurück.</p>
      </div>
      <aside id="aufgaben" className="panel">
        <h2>Übungsaufgaben</h2><p className="filter-count mt-2" aria-live="polite">{tasks.filter(task => task.done).length} / {tasks.length} erledigt</p>
        <ul className="sim-task-list">{tasks.map(task => <li key={task.title}>
          {task.done ? <CheckCircle2 size={16} aria-label="Erledigt" /> : <Circle size={16} aria-hidden="true" />}
          <div><strong>{task.title}</strong><br />{task.goal}
            {!task.done && <details><summary className="text-link">Tipp anzeigen</summary><code>{task.hint}</code></details>}
          </div>
        </li>)}</ul>
      </aside>
    </div>
  </>;
}
