import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { distros } from '../data/distros';
import { questions, recommend, type FinderAnswers } from '../data/finder';
import { Callout, DistroLogo, PageHeading } from '../components/ui';

export default function Finder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<FinderAnswers>({});
  const heading = useRef<HTMLElement>(null);
  const stepChanged = useRef(false);
  useEffect(() => {
    if (stepChanged.current) heading.current?.focus();
  }, [step]);
  function goTo(next: number) {
    stepChanged.current = true;
    setStep(next);
  }
  const current = questions[step];
  const results = current ? [] : recommend(distros, answers);
  return <>
    <PageHeading title="Distribution-Finder" description="Beantworte Fragen zu deinem Rechner und deiner Arbeitsweise. Du bekommst drei begründete Empfehlungen." />
    {current ? <form className="panel finder-form" onSubmit={event => { event.preventDefault(); if (answers[current.key]) goTo(step + 1); }}>
      <p className="filter-count">Frage {step + 1} von {questions.length}</p>
      <progress max={questions.length} value={step} aria-label="Beantwortete Fragen" />
      <fieldset className="mt-3" key={current.key}>
        <legend ref={element => { heading.current = element; }} tabIndex={-1}>{current.prompt}</legend>
        <div className="quiz-options">{current.options.map(([id, label]) => <label className="quiz-option" key={id}>
          <input type="radio" name={current.key} value={id} checked={answers[current.key] === id} onChange={() => setAnswers(a => ({ ...a, [current.key]: id }))} />{label}
        </label>)}</div>
      </fieldset>
      <div className="button-row">
        <button type="button" className="button button-secondary" disabled={!step} onClick={() => goTo(step - 1)}>Zurück</button>
        <button type="submit" className="button button-primary" disabled={!answers[current.key]}>{step === questions.length - 1 ? 'Empfehlungen anzeigen' : 'Weiter'}</button>
      </div>
    </form> : <div className="stack">
      <div className="section-head"><h2 ref={element => { heading.current = element; }} tabIndex={-1}><Compass size={21} className="inline-block mr-2" />Deine Empfehlungen</h2>
        <button type="button" className="button button-secondary" onClick={() => goTo(0)}>Antworten ändern</button>
      </div>
      {results.map(({ distro, reasons }) => <article key={distro.id} className="panel finder-result">
        <div className="pronounced-heading"><DistroLogo distro={distro} /><div><h3>{distro.name}</h3><p>{distro.tagline}</p></div></div>
        <ul className="bullet-list">{(reasons.length ? reasons : [distro.usability]).map(reason => <li key={reason}>{reason}</li>)}</ul>
        <p><strong>Vor dem Ausprobieren</strong> {distro.limitations[0]} {distro.requirements}</p>
        <Link className="button button-secondary mt-3" to={'/distributionen/' + distro.id}>Profil öffnen</Link>
      </article>)}
      {answers.privacy === 'isolated' && !results.some(r => r.distro.id === 'qubes-os') && <Callout title="Hardware für Isolation">Qubes OS benötigt kompatible Virtualisierungshardware und empfiehlt mindestens 16 GB RAM. Die hier gezeigten Alternativen eignen sich für unterschiedliche Formen von VM- oder Container-Isolation.</Callout>}
      <p className="page-intro">Die Auswahl gewichtet zuerst die Hardware sowie spezielle Anforderungen. Erfahrung, Desktop, Aktualisierungsmodell und Einsatzzweck bestimmen die Reihenfolge passender Projekte.</p>
      <div className="button-row">
        <Link className="button button-primary" to={'/vergleich?' + results.map(r => 'd=' + r.distro.id).join('&')}>Ergebnisse vergleichen</Link>
        <button type="button" className="button button-secondary" onClick={() => { setAnswers({}); goTo(0); }}>Neu beginnen</button>
      </div>
    </div>}
  </>;
}
