import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CodeBlock, External, PageHeading, Callout } from '../components/ui';
import { managers, translatePackage } from '../data/packages';

export default function Translator() {
  const [input, setInput] = useState('sudo apt install firefox');
  const [target, setTarget] = useState('pacman');
  const [aptFlavor, setAptFlavor] = useState('debian');
  const [result, setResult] = useState(() => translatePackage(input, target, aptFlavor));
  return <>
    <PageHeading title="Befehlsübersetzer" description="Übertrage einzelne Paketbefehle zwischen Linux-Paketmanagern." trail={[{ text: 'Befehlsbibliothek', to: '/befehle' }]} />
    <form className="panel translator readable" onSubmit={event => { event.preventDefault(); setResult(translatePackage(input, target, aptFlavor)); }}>
      <label className="field">Quellbefehl
        <textarea value={input} onChange={e => setInput(e.target.value)} spellCheck={false} autoCapitalize="off" rows={2} required />
      </label>
      <div className="two-columns">
        <label className="field">Ziel-Paketmanager<select value={target} onChange={e => setTarget(e.target.value)}>
          {managers.map(manager => <option key={manager.id} value={manager.id}>{manager.name}</option>)}
        </select></label>
        {target === 'apt' && <label className="field">APT-Distribution<select value={aptFlavor} onChange={e => setAptFlavor(e.target.value)}>
          <option value="debian">Debian Stable</option><option value="ubuntu">Ubuntu</option><option value="linux-mint">Linux Mint</option>
        </select></label>}
      </div>
      <button type="submit" className="button button-primary">Übersetzen</button>
      <div aria-live="polite">
        {result.error ? <Callout title="Übersetzung nicht verfügbar">{result.error}</Callout> :
          <><CodeBlock code={result.output || ''} label="Zielbefehl" /><p className="mt-2">{result.note}</p>{result.source && <External href={result.source}>Offizielle Dokumentation</External>}</>}
      </div>
    </form>
    <div className="content-section readable">
      <h2>Welche Befehle sind möglich?</h2>
      <p>Unterstützt werden ausgewählte Befehle zum Installieren, Entfernen und Suchen. Paketnamen unterscheiden sich je nach Repository. Programme wie Firefox haben hinterlegte Kennungen für mehrere Systeme.</p>
      <Link to="/befehle?kategorie=Paketverwaltung" className="text-link">Befehle zur Paketverwaltung</Link>
    </div>
  </>;
}
