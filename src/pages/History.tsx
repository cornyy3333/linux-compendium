import { useState } from 'react';
import { Link } from 'react-router-dom';
import { External, PageHeading } from '../components/ui';
import { timeline } from '../data/learning';
import { useStore } from '../state';

const categories = ['All', ...new Set(timeline.map(event => event.category))];

export default function History() {
  const [category, setCategory] = useState('All');
  const { recordActivity } = useStore();
  return <>
    <PageHeading title="Linux History" description="Explore milestones in the kernel, Linux distributions and open-source software.">
      <Link to="/stammbaum" className="button button-secondary">Distribution Family Tree</Link>
    </PageHeading>
    <div className="section-nav" role="group" aria-label="Filter timeline">
      {categories.map(item => <button key={item} type="button" className="chip" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <ol className="history-list content-section">
      {timeline.filter(event => category === 'All' || event.category === category).map(event =>
        <li key={event.id}>
          <details onToggle={e => { if (e.currentTarget.open) recordActivity('history', event.id); }}>
            <summary><time dateTime={event.year}>{event.year}</time> {event.title}</summary>
            <p>{event.text}</p>
            <ul className="quick-links">
              <li><External href={event.url}>{event.source}</External></li>
              {'distro' in event && <li><Link to={'/distributionen/' + event.distro}>Distribution profile</Link></li>}
            </ul>
          </details>
        </li>)}
    </ol>
  </>;
}
