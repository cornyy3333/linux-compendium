import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PageHeading } from './ui';

export default function NotFound() {
  useEffect(() => { document.title = '404 · Linux Compendium'; }, []);
  return <>
    <PageHeading title="404 · Page not found" />
    <pre className="missing-terminal"><span className="sim-prompt">guest@compendium:~$</span> cd requested-page{'\n'}bash: cd: requested-page: No such file or directory</pre>
    <div className="button-row"><Link to="/" className="button button-primary">Back to home</Link><Link to="/terminal" className="button button-secondary">Terminal Playground</Link></div>
  </>;
}
