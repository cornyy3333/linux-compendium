import { Link } from 'react-router-dom';
import { PageHeading } from '../components/ui';
import { lessons } from '../data/academy';
import { roadmap } from '../data/learning';
import { useStore } from '../state';

export default function Roadmap() {
  const { roadmap: completed, toggleRoadmap } = useStore();
  const count = roadmap.filter(topic => completed.includes(topic.id)).length;
  return <>
    <PageHeading title="Linux Learning Roadmap" description="Read the linked lessons, try the commands, and mark each topic complete when you can meet its goal." />
    <section className="panel">
      <label htmlFor="roadmap-progress">{count} of {roadmap.length} topics complete</label>
      <progress id="roadmap-progress" value={count} max={roadmap.length} />
    </section>
    <div className="content-section stack">
      {roadmap.map(topic => <section className="panel roadmap-topic" id={topic.id} key={topic.id}>
        <h2>{topic.title}</h2>
        <label className="inline-check"><input type="checkbox" checked={completed.includes(topic.id)} onChange={() => toggleRoadmap(topic.id)} />Complete<span className="sr-only"> {topic.title}</span></label>
        <p>{topic.goal}</p>
        <ul className="quick-links">
          {topic.lessons.map(id => <li key={id}><Link to={'/academy/' + id}>{lessons.find(lesson => lesson.id === id)?.title}</Link></li>)}
          {topic.commands.map(command => <li key={command}><Link to={'/befehle?q=' + encodeURIComponent(command)}><code>{command}</code></Link></li>)}
          {topic.id === 'terminal' && <li><Link to="/terminal#aufgaben">Practice in the Terminal Playground</Link></li>}
        </ul>
      </section>)}
    </div>
  </>;
}
