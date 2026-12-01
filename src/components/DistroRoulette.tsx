import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shuffle } from 'lucide-react';
import { distros } from '../data/distros';
import { useStore } from '../state';
import { DistroLogo } from './ui';

const active = distros.filter(distro => distro.status === 'Aktiv');

export default function DistroRoulette() {
  const { activity, recordActivity } = useStore();
  const [id, setId] = useState('');
  const distro = active.find(item => item.id === id);

  function discover() {
    const eligible = active.filter(item => item.id !== id);
    const unseen = eligible.filter(item => !activity.distros?.includes(item.id));
    const pool = unseen.length ? unseen : eligible;
    const next = pool[Math.floor(Math.random() * pool.length)];
    setId(next.id);
    recordActivity('distros', next.id);
  }

  return <section className="panel roulette" aria-labelledby="roulette-title">
    <div className="section-head"><h2 id="roulette-title">Distro Roulette</h2>
      <button type="button" className="button button-secondary" onClick={discover}><Shuffle size={16} />{id ? 'Discover another' : 'Discover a distro'}</button>
    </div>
    <div aria-live="polite">{distro && <>
      <div className="pronounced-heading"><DistroLogo distro={distro} size={28} /><h3>{distro.name}</h3></div>
      <p>{distro.tagline}</p>
      <ul className="bullet-list">{distro.advantages.slice(0, 2).map(advantage => <li key={advantage}>{advantage}</li>)}</ul>
      <Link className="text-link" to={'/distributionen/' + distro.id}>Open full profile</Link>
    </>}</div>
  </section>;
}
