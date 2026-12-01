import { useId, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { Question } from '../data/academy';

export default function Quiz({ questions, onFinish }: { questions: Question[]; onFinish?: (score: number, max: number) => void }) {
  const id = useId();
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(0);
  const question = questions[index];

  function check() {
    if (choice === null || checked) return;
    setChecked(true);
    const score = correct + Number(choice === question.answer);
    setCorrect(score);
    if (index === questions.length - 1) onFinish?.(score, questions.length);
  }
  function next() {
    setIndex(i => i + 1);
    setChoice(null);
    setChecked(false);
  }
  function restart() {
    setIndex(0);
    setChoice(null);
    setChecked(false);
    setCorrect(0);
  }

  if (!question) return <div className="panel quiz-panel" role="status">
    <h3>Quiz abgeschlossen</h3>
    <p className="mt-2">{correct} von {questions.length} Antworten waren richtig.</p>
    <button type="button" className="button button-secondary mt-3" onClick={restart}>Erneut versuchen</button>
  </div>;
  return <div className="panel quiz-panel">
    <p className="filter-count">Frage {index + 1} von {questions.length}</p>
    <progress value={index + Number(checked)} max={questions.length} aria-label="Quizfortschritt" />
    <form onSubmit={event => { event.preventDefault(); check(); }}>
      <fieldset className="mt-2 border-0 p-0">
        <legend className="text-lg font-semibold" id={id}>{question.prompt}</legend>
        <div className="quiz-options" aria-labelledby={id}>
          {question.options.map((answer, i) => {
            const right = checked && i === question.answer;
            const wrong = checked && i === choice && !right;
            return <label className={'quiz-option' + (right ? ' is-correct' : wrong ? ' is-wrong' : '')} key={answer}>
              <input type="radio" name={id} checked={i === choice} disabled={checked} onChange={() => setChoice(i)} />
              {answer}{right && <Check size={16} aria-label="Richtige Antwort" />}{wrong && <X size={16} aria-label="Falsche Antwort" />}
            </label>;
          })}
        </div>
      </fieldset>
      {checked && <div className="quiz-feedback" role="status">
        <p className={choice === question.answer ? 'correct-text' : 'wrong-text'}><strong>{choice === question.answer ? 'Richtig' : 'Falsch'}</strong></p>
        <p>{question.feedback}</p>
      </div>}
      {checked ? <button type="button" className="button button-primary" onClick={next}>{index === questions.length - 1 ? 'Ergebnis ansehen' : 'Nächste Frage'}</button>
        : <button type="submit" className="button button-primary" disabled={choice === null}>Antwort prüfen</button>}
    </form>
  </div>;
}
