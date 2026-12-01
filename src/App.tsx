import { assetUrl } from './asset-url';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Bookmark, Globe2, Menu, Moon, Search as SearchIcon, Sun, X } from 'lucide-react';
import { homeLink, navigation, navEntries } from './navigation';
import { StoreProvider, useStore } from './state';
import Home from './pages/Home';
import NotFound from './components/NotFound';

const Search = lazy(() => import('./components/Search'));
const Distros = lazy(() => import('./pages/Distros'));
const DistroDetail = lazy(() => import('./pages/DistroDetail'));
const Commands = lazy(() => import('./pages/Commands'));
const Translator = lazy(() => import('./pages/Translator'));
const Terminal = lazy(() => import('./pages/Terminal'));
const Finder = lazy(() => import('./pages/Finder'));
const Compare = lazy(() => import('./pages/Compare'));
const Academy = lazy(() => import('./pages/Academy'));
const Desktops = lazy(() => import('./pages/Desktops'));
const Tree = lazy(() => import('./pages/Tree'));
const Troubleshooting = lazy(() => import('./pages/Troubleshooting'));
const Gaming = lazy(() => import('./pages/Gaming'));
const Glossary = lazy(() => import('./pages/Glossary'));
const Foundations = lazy(() => import('./pages/Foundations'));
const Installation = lazy(() => import('./pages/Installation'));
const Collection = lazy(() => import('./pages/Collection'));
const Roadmap = lazy(() => import('./pages/Roadmap'));
const History = lazy(() => import('./pages/History'));
const Sources = lazy(() => import('./pages/Sources'));

function Site() {
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState(false);
  const { theme, toggleTheme, visit } = useStore();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearch(value => !value);
      }
      if (event.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  useEffect(() => {
    setMenu(false);
    setSearch(false);
    const path = pathname.replace(/\/+$/, '') || '/';
    const entry = navEntries.find(item => item.path === path);
    if (entry && !(path === '/befehle' && new URLSearchParams(window.location.search).has('befehl')) && path !== '/sammlung') visit({ title: entry.title, path: entry.path });
    if (entry) document.title = path === '/' ? 'Linux Compendium' : entry.title + ' · Linux Compendium';
    if (!hash) window.scrollTo(0, 0);
    else {
      let anchor = hash.slice(1);
      try { anchor = decodeURIComponent(anchor); } catch { /* malformed fragment */ }
      const scroll = () => {
        const target = document.getElementById(anchor);
        target?.scrollIntoView();
        return Boolean(target);
      };
      if (!scroll()) {
        const observer = new MutationObserver(() => { if (scroll()) observer.disconnect(); });
        const main = document.getElementById('inhalt');
        if (main) observer.observe(main, { subtree: true, childList: true });
        return () => observer.disconnect();
      }
    }
    // Tracking is keyed only by navigation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash]);

  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  const themeLabel = theme === 'dark' ? 'Hellmodus aktivieren' : 'Dunkelmodus aktivieren';
  return <>
    <a className="skip-link" href="#inhalt">Zum Inhalt springen</a>
    <header className="topbar">
      <div className="topbar-brand">
        <button type="button" className="icon-button mobile-menu" aria-label={menu ? 'Navigation schließen' : 'Navigation öffnen'} aria-expanded={menu} aria-controls="sidebar" onClick={() => setMenu(!menu)}>{menu ? <X size={20} /> : <Menu size={21} />}</button>
        <Link to="/" className="brand"><img src={assetUrl("mark.svg")} alt="" width="34" height="34" /><span>Linux <b>Compendium</b></span></Link>
      </div>
      <button type="button" className="search-trigger" onClick={() => setSearch(true)} aria-label="Globale Suche öffnen" aria-keyshortcuts="Control+K Meta+K">
        <SearchIcon size={17} /><span>Suche im Compendium …</span><kbd>Strg K</kbd>
      </button>
      <div className="topbar-actions">
        <button type="button" className="icon-button mobile-search" aria-label="Globale Suche öffnen" onClick={() => setSearch(true)}><SearchIcon size={20} /></button>
        <Link to="/sammlung" className="icon-button collection-link" aria-label="My Library" title="My Library"><Bookmark size={18} /></Link>
        <button type="button" className="icon-button theme-button" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}><ThemeIcon size={19} /></button>
      </div>
    </header>
    {menu && <button type="button" className="mobile-scrim" onClick={() => setMenu(false)} aria-label="Navigation schließen" />}
    <aside id="sidebar" className={'sidebar' + (menu ? ' is-open' : '')}>
      <nav aria-label="Hauptnavigation">
        <NavLink to="/" end className="nav-link"><homeLink.icon size={17} /><span>{homeLink.title}</span></NavLink>
        {navigation.map(group => <div key={group.title} className="nav-group">
          <p className="nav-label">{group.title}</p>
          {group.entries.map(({ path, title, icon: Icon }) => <NavLink key={path} to={path} className="nav-link">
            <Icon size={17} /><span>{title}</span>
          </NavLink>)}
        </div>)}
        <div className="nav-foot"><Link to="/quellen" className="nav-link"><Globe2 size={16} /><span>Quellen & Medien</span></Link></div>
      </nav>
    </aside>
    <main id="inhalt" tabIndex={-1} className="main-content">
      <div className="container">
        <Suspense fallback={<div className="loading" role="status">Seite wird geladen …</div>}>
          <Routes>
            <Route index element={<Home />} />
            <Route path="/grundlagen" element={<Foundations />} />
            <Route path="/distributionen" element={<Distros />} />
            <Route path="/distributionen/:id" element={<DistroDetail />} />
            <Route path="/befehle" element={<Commands />} />
            <Route path="/pakete/uebersetzer" element={<Translator />} />
            <Route path="/terminal" element={<Terminal />} />
            <Route path="/finder" element={<Finder />} />
            <Route path="/vergleich" element={<Compare />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/academy/:id" element={<Academy />} />
            <Route path="/quiz" element={<Academy quizOnly />} />
            <Route path="/desktops" element={<Desktops />} />
            <Route path="/desktops/:id" element={<Desktops />} />
            <Route path="/stammbaum" element={<Tree />} />
            <Route path="/fehlerbehebung" element={<Troubleshooting />} />
            <Route path="/fehlerbehebung/:id" element={<Troubleshooting />} />
            <Route path="/gaming" element={<Gaming />} />
            <Route path="/lexikon" element={<Glossary />} />
            <Route path="/lexikon/:id" element={<Glossary />} />
            <Route path="/installation" element={<Installation />} />
            <Route path="/sammlung" element={<Collection />} />
            <Route path="/quellen" element={<Sources />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/history" element={<History />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <footer className="footer"><span>Linux Compendium</span><Link to="/quellen">Quellen & Medien</Link></footer>
      </div>
    </main>
    {search && <Suspense fallback={null}><Search close={() => setSearch(false)} /></Suspense>}
  </>;
}

export default function App() { return <StoreProvider><Site /></StoreProvider>; }
