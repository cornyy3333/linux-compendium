import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, GraduationCap, SquareTerminal } from 'lucide-react';
import { lessons, type Lesson } from '../data/academy';
import { CodeBlock, Empty, External, Favorite, PageHeading } from '../components/ui';
import { GlossaryText } from '../components/GlossaryText';
import { useDocument } from '../components/useDocument';
import Quiz from '../components/Quiz';
import { useStore } from '../state';

export const levels = ['Anfänger', 'Fortgeschritten', 'Experten'] as const;

function GeneralQuiz() {
  const [level, setLevel] = useState('');
  const pool = lessons.filter(lesson => !level || lesson.level === level);
  const questions = pool.filter((_, i) => level || i % 2 === 0).slice(0, 10).map((lesson, i) => lesson.quiz[i % lesson.quiz.length]);
  return <>
    <PageHeading title="Linux-Wissensquiz" description="Teste dein Wissen mit Fragen zu Linux, Terminal und Systemverwaltung. Nach jeder Antwort kannst du die Begründung lesen." />
    <div className="section-nav level-tabs" aria-label="Fragen nach Niveau">
      {['', ...levels].map(l => <button type="button" className="chip" key={l} aria-pressed={level === l} onClick={() => setLevel(l)}>{l || 'Alle Stufen'}</button>)}
    </div>
    <Quiz key={level} questions={questions} />
  </>;
}

function LessonDetail({ lesson }: { lesson: Lesson }) {
  const { complete, progress } = useStore();
  const path = '/academy/' + lesson.id;
  useDocument(lesson.title, path);
  const next = lessons[lessons.indexOf(lesson) + 1];
  return <article>
    <PageHeading title={lesson.title} description={lesson.description} trail={[{ text: 'Linux Academy', to: '/academy' }]}>
      <Favorite path={path} title={lesson.title} />
    </PageHeading>
    <div className="distro-meta"><span className="chip">{lesson.level}</span>
      {Object.hasOwn(progress, lesson.id) && <span className="chip success">{progress[lesson.id] === 100 ? 'Abgeschlossen' : 'Quiz bearbeitet'}</span>}
    </div>
    {lesson.sections.map(section => <section key={section.title} className="content-section readable">
      <h2>{section.title}</h2>
      <p><GlossaryText text={section.text} /></p>
      {section.code && <CodeBlock code={section.code} />}
    </section>)}
    <section className="content-section readable" id="praxis">
      <h2>Praxisaufgabe</h2>
      <div className="panel mt-3">
        <h3>{lesson.task.title}</h3><p><GlossaryText text={lesson.task.text} /></p>
        <details className="mt-3"><summary className="text-link">Lösung zur Selbstkontrolle</summary><p className="mt-1"><GlossaryText text={lesson.task.expected} /></p></details>
      </div>
      {lesson.level === 'Anfänger' && <Link to="/terminal" className="button button-secondary mt-3"><SquareTerminal size={16} />Terminal-Simulator öffnen</Link>}
    </section>
    <section className="content-section" id="abschlussquiz">
      <h2 className="mb-3">Abschlussquiz</h2>
      <Quiz key={lesson.id} questions={lesson.quiz} onFinish={(correct, max) => complete(lesson.id, Math.round(correct * 100 / max))} />
    </section>
    <section className="content-section readable"><h2>Quellen</h2><ul className="linked-list">{lesson.sources.map(source => <li key={source.url}><External href={source.url}>{source.name}</External></li>)}</ul></section>
    {next && <Link className="button button-secondary mt-5" to={'/academy/' + next.id}>Nächstes Kapitel · {next.title}</Link>}
  </article>;
}

function AcademyIndex() {
  const [level, setLevel] = useState('');
  const { progress } = useStore();
  const done = lessons.filter(lesson => progress[lesson.id] === 100).length;
  const shown = lessons.filter(lesson => !level || lesson.level === level);
  return <>
    <PageHeading title="Linux Academy" description="Lerne vom ersten Terminalbefehl bis zu Linux-Hardening. Jedes Kapitel enthält Erklärungen, eine Praxisaufgabe und ein Abschlussquiz.">
      <Link className="button button-secondary" to="/quiz">Wissensquiz starten</Link>
    </PageHeading>
    <div className="panel progress-panel"><h3>Dein Lernfortschritt</h3><p>{done} von {lessons.length} Kapiteln abgeschlossen</p><progress max={lessons.length} value={done} aria-label="Abgeschlossene Kapitel" /></div>
    <div className="section-nav level-tabs" aria-label="Kapitelniveau">
      {['', ...levels].map(item => <button className="chip" type="button" key={item} aria-pressed={item === level} onClick={() => setLevel(item)}>{item || 'Alle Stufen'}</button>)}
    </div>
    {levels.filter(item => !level || item === level).map(item => <section className="content-section" key={item}>
      <div className="section-head"><h2>{item}</h2></div>
      <div className="cards-grid">
        {shown.filter(lesson => lesson.level === item).map(lesson => <Link key={lesson.id} className="lesson-card" to={'/academy/' + lesson.id}>
          {progress[lesson.id] === 100 ? <CheckCircle2 size={20} color="var(--success)" aria-label="Abgeschlossen" /> : <GraduationCap size={20} color="var(--accent)" />}
          <h3>{lesson.title}</h3><p>{lesson.description}</p>
        </Link>)}
      </div>
    </section>)}
  </>;
}

export default function Academy({ quizOnly = false }: { quizOnly?: boolean }) {
  const { id } = useParams();
  if (quizOnly) return <GeneralQuiz />;
  if (id) {
    const lesson = lessons.find(l => l.id === id);
    return lesson ? <LessonDetail key={id} lesson={lesson} /> : <Empty title="Kapitel nicht gefunden"><Link to="/academy">Alle Kapitel</Link></Empty>;
  }
  return <AcademyIndex />;
}
