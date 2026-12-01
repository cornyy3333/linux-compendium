import { Link } from 'react-router-dom';
import { BookOpen, Clock3 } from 'lucide-react';
import { lessons } from '../data/academy';
import { Empty, Favorite, PageHeading } from '../components/ui';
import { roadmap } from '../data/learning';
import { useStore } from '../state';

export default function Collection() {
  const { favorites, recent, progress, roadmap: completed, activity, achievementsEnabled, toggleAchievements } = useStore();
  const topicsComplete = roadmap.filter(topic => completed.includes(topic.id)).length;
  const milestones: [string, string, number, number][] = [
    ['Hello World', 'Run your first command in the playground.', activity.commands?.length ?? 0, 1],
    ['Terminal Explorer', 'Try ten different commands.', activity.commands?.length ?? 0, 10],
    ['Distro Hopper', 'Discover ten different distributions.', activity.distros?.length ?? 0, 10],
    ['Linux Historian', 'Read three timeline entries.', activity.history?.length ?? 0, 3],
    ['Shell Apprentice', 'Complete three terminal exercises.', activity['terminal-tasks']?.length ?? 0, 3],
    ['Open Source Enthusiast', 'Complete the learning roadmap.', topicsComplete, roadmap.length],
  ];
  const attempted = lessons.filter(lesson => Object.hasOwn(progress, lesson.id));
  return <>
    <PageHeading title="My Library" description="Bookmarks, recently visited pages and learning progress are saved in this browser." />
    <div className="two-columns">
      <section className="panel"><h2>Bookmarks</h2>
        {favorites.length ? <div className="stack mt-3">{favorites.map(page => <div className="flex items-center justify-between gap-3" key={page.path}>
          <Link className="text-link break-all" to={page.path}>{page.title}</Link><Favorite path={page.path} title={page.title} iconOnly />
        </div>)}</div> : <div className="mt-3"><Empty title="No bookmarks yet">Use the bookmark button on a profile, command, lesson or glossary entry.</Empty></div>}
      </section>
      <section className="panel"><h2>Recently visited</h2>
        {recent.length ? <ul className="linked-list">{recent.map(page => <li key={page.path}><Link to={page.path}><Clock3 size={16} />{page.title}</Link></li>)}</ul>
          : <div className="mt-3"><Empty title="No recent pages">Pages you open appear here.</Empty></div>}
      </section>
    </div>
    <section className="content-section panel">
      <div className="section-head"><h2>Learning Roadmap</h2><Link className="text-link" to="/roadmap">Open roadmap</Link></div>
      <p>{topicsComplete} of {roadmap.length} topics complete</p>
      <progress value={topicsComplete} max={roadmap.length} aria-label="Roadmap progress" />
    </section>
    <section className="content-section panel">
      <div className="section-head"><h2>Achievements</h2><label className="inline-check"><input type="checkbox" checked={achievementsEnabled} onChange={toggleAchievements} />Track activity</label></div>
      {achievementsEnabled && <ul className="achievement-list">{milestones.map(([title, description, value, target]) =>
        <li key={title}><div><strong>{title}</strong><p>{description}</p></div><span>{value >= target ? 'Complete' : value + ' / ' + target}</span></li>)}</ul>}
    </section>
    <section className="content-section"><div className="section-head"><h2>Academy progress</h2><Link className="text-link" to="/academy">Open Linux Academy</Link></div>
      {attempted.length ? <div className="two-columns">{attempted.map(lesson => <div key={lesson.id} className="panel">
        <h3><Link className="text-link" to={'/academy/' + lesson.id}><BookOpen size={16} className="inline mr-2" />{lesson.title}</Link></h3>
        <p>{Math.round(progress[lesson.id] / 100 * lesson.quiz.length)} of {lesson.quiz.length} correct answers on your best attempt</p>
        <progress max={100} value={progress[lesson.id]} aria-label={'Quiz progress for ' + lesson.title} />
      </div>)}</div> : <Empty title="No completed quizzes">Your Academy quiz results appear here.</Empty>}
    </section>
  </>;
}
