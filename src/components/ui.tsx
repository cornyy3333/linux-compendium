import { assetUrl } from '../asset-url';
import { useEffect, useState, type PropsWithChildren, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Bookmark, Check, ChevronRight, Copy, House, Link2 } from 'lucide-react';
import { useStore } from '../state';
import { distroMedia } from '../data/media';
import type { Distro } from '../data/distro-types';

export function slugify(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function Breadcrumbs({ items = [] }: { items?: { text: string; to?: string }[] }) {
  return <nav className="breadcrumbs" aria-label="Brotkrümelnavigation">
    <Link to="/" aria-label="Übersicht"><House size={14} /></Link>
    {items.map(({ text, to }) => <span key={text}><ChevronRight size={13} aria-hidden="true" />{to ? <Link to={to}>{text}</Link> : <span aria-current="page">{text}</span>}</span>)}
  </nav>;
}
export function PageHeading({ title, description, children, trail }: PropsWithChildren<{
  title: string; description?: string; trail?: { text: string; to?: string }[];
}>) {
  return <header className="page-heading">
    <Breadcrumbs items={[...(trail || []), { text: title }]} />
    <div className="heading-flex">
      <div><h1>{title}</h1>{description && <p className="page-intro">{description}</p>}</div>
      {children && <div className="heading-actions">{children}</div>}
    </div>
  </header>;
}

export function DistroLogo({ distro, size = 42 }: { distro: Pick<Distro, 'id' | 'name' | 'color'>; size?: number }) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const media = distroMedia[distro.id];
  return <span className="distro-logo" aria-hidden="true" style={{ color: distro.color, width: size, height: size }}>
    {media?.logo && media.logo !== failedUrl ? <img src={assetUrl(media.logo)} alt="" width={size} height={size} onError={() => setFailedUrl(media.logo)} /> :
      <span className="logo-initial">{distro.name.split(/\s+/).slice(0, 2).map(word => word[0]).join('')}</span>}
  </span>;
}

export function Favorite({ path, title, iconOnly = false }: { path: string; title: string; iconOnly?: boolean }) {
  const { favorites, toggleFavorite } = useStore();
  const active = favorites.some(p => p.path === path);
  const label = active ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen';
  return <button type="button" className={iconOnly ? 'icon-button' : 'button button-secondary'} aria-label={label} title={label} aria-pressed={active} onClick={() => toggleFavorite({ path, title })}>
    <Bookmark size={16} fill={active ? 'currentColor' : 'none'} />
    {!iconOnly && (active ? 'Gespeichert' : 'Speichern')}
  </button>;
}

export function CopyButton({ value, compact = false, english = false }: { value: string; compact?: boolean; english?: boolean }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const label = (english
    ? { idle: 'Copy', copied: 'Copied', manual: 'Copy manually' }
    : { idle: 'Kopieren', copied: 'Kopiert', manual: 'Bitte manuell kopieren' })[status];
  useEffect(() => {
    if (status === 'idle') return;
    const timeout = window.setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timeout);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      const field = document.createElement('textarea');
      field.value = value;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      let success = false;
      try { success = document.execCommand('copy'); } catch { /* manual selection remains available */ }
      field.remove();
      setStatus(success ? 'copied' : 'manual');
    }
  }
  return <button type="button" className={compact ? 'icon-button code-copy' : 'button button-secondary code-copy'} aria-label={label} title={label} onClick={copy}>
    {status === 'copied' ? <Check size={15} /> : <Copy size={15} />}
    {!compact && label}<span className="sr-only" role="status">{status === 'idle' ? '' : label}</span>
  </button>;
}

export function CodeBlock({ code, label, english = false }: { code: string; label?: string; english?: boolean }) {
  return <div className="code-block">
    {label && <div className="code-label">{label}</div>}
    <pre><code>{code}</code></pre><CopyButton value={code} compact english={english} />
  </div>;
}

export function Callout({ children, title = 'Hinweis', warning = false }: PropsWithChildren<{ title?: string; warning?: boolean }>) {
  return <aside className={warning ? 'callout callout-warning' : 'callout'}>
    {warning && <AlertTriangle size={18} />}
    <div><strong>{title}</strong><div>{children}</div></div>
  </aside>;
}

export function External({ href, children }: PropsWithChildren<{ href: string }>) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="external">{children}<Link2 size={14} aria-hidden="true" /></a>;
}

export function Empty({ title = 'Keine Treffer', children }: PropsWithChildren<{ title?: string }>) {
  return <div className="empty-state"><strong>{title}</strong>{children && <p>{children}</p>}</div>;
}

export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return <dl className="facts">{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}
