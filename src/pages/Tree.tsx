import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { Maximize, Minus, Plus } from 'lucide-react';
import { distros } from '../data/distros';
import type { Distro } from '../data/distro-types';
import { DistroLogo, PageHeading } from '../components/ui';

const nodeWidth = 169;
const nodeHeight = 32;
const horizontal = 216;
const vertical = 40;
const margin = 22;
type Node = { distro: Distro; x: number; y: number; parent?: Node };
type View = { x: number; y: number; scale: number };

function arrange(list: Distro[]) {
  const children = new Map<string, Distro[]>();
  const present = new Set(list.map(d => d.id));
  const roots = list.filter(d => !d.parent || !present.has(d.parent));
  for (const d of list) if (d.parent && present.has(d.parent)) children.set(d.parent, [...(children.get(d.parent) || []), d]);
  const nodes: Node[] = [];
  let row = 0;
  const visited = new Set<string>();
  function add(d: Distro, depth: number, parent?: Node): Node {
    const node = { distro: d, x: margin + horizontal * depth, y: margin + vertical * row, parent };
    visited.add(d.id);
    nodes.push(node);
    const descendants = (children.get(d.id) || []).filter(child => !visited.has(child.id));
    if (descendants.length) {
      const kids = descendants.map(child => add(child, depth + 1, node));
      node.y = (kids[0].y + kids[kids.length - 1].y) / 2;
    } else row++;
    return node;
  }
  roots.forEach(d => { add(d, 0); row += .45; });
  list.filter(d => !visited.has(d.id)).forEach(d => add(d, 0));
  return { nodes, width: Math.max(1, ...nodes.map(n => n.x + nodeWidth + margin)), height: Math.max(1, ...nodes.map(n => n.y + nodeHeight + margin)) };
}

export default function Tree() {
  const [family, setFamily] = useState('');
  const graph = useMemo(() => arrange(distros.filter(d => !family || d.family === family)), [family]);
  const [view, setView] = useState<View>({ x: 0, y: 0, scale: 1 });
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startX: number; startY: number; x: number; y: number } | null>(null);

  function fit(full = false) {
    if (!viewport.current) return;
    const w = viewport.current.clientWidth;
    const h = viewport.current.clientHeight;
    const scale = Math.max(.35, Math.min(1, w / graph.width, full ? h / graph.height : 1));
    setView({ x: Math.max(2, (w - graph.width * scale) / 2), y: 4, scale });
  }
  useEffect(() => { fit(!!family); }, [graph]);

  function zoom(factor: number, at?: { x: number; y: number }) {
    const el = viewport.current;
    setView(v => {
      const scale = Math.min(2.5, Math.max(.28, v.scale * factor));
      const x = at?.x ?? (el?.clientWidth || 0) / 2;
      const y = at?.y ?? (el?.clientHeight || 0) / 2;
      return { x: x - (x - v.x) * scale / v.scale, y: y - (y - v.y) * scale / v.scale, scale };
    });
  }
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const wheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      zoom(event.deltaY < 0 ? 1.1 : 1 / 1.1, { x: event.clientX - rect.x, y: event.clientY - rect.y });
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, []);

  function begin(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as Element).closest('a') || event.button !== 0) return;
    viewport.current?.setPointerCapture(event.pointerId);
    drag.current = { startX: event.clientX, startY: event.clientY, x: view.x, y: view.y };
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (start) setView(v => ({ ...v, x: start.x + event.clientX - start.startX, y: start.y + event.clientY - start.startY }));
  }

  return <>
    <PageHeading title="Linux-Stammbaum" description="Erkunde, welche Distributionen unabhängig entwickelt werden und welche auf anderen Projekten aufbauen.">
      <Link to="/history" className="button button-secondary">Linux History</Link>
    </PageHeading>
    <div className="tree-toolbar">
      <label className="field">Distributionsfamilie<select value={family} onChange={e => setFamily(e.target.value)}>
        <option value="">Alle Distributionen</option>{['Debian', 'Arch', 'Fedora', 'SUSE', 'Andere'].map(x => <option key={x}>{x}</option>)}
      </select></label>
      <button type="button" className="icon-button self-end" onClick={() => zoom(1 / 1.22)} aria-label="Verkleinern"><Minus size={16} /></button>
      <span className="self-end mb-2">{Math.round(view.scale * 100)} %</span>
      <button type="button" className="icon-button self-end" onClick={() => zoom(1.22)} aria-label="Vergrößern"><Plus size={16} /></button>
      <button type="button" className="button button-secondary self-end" onClick={() => fit(true)}><Maximize size={14} />Übersicht</button>
    </div>
    <div ref={viewport} className="tree-viewport" tabIndex={0} aria-label="Interaktiver Stammbaum" aria-describedby="tree-help" onPointerDown={begin} onPointerMove={move} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}
      onKeyDown={event => {
        if (event.target !== event.currentTarget) return;
        const directions: Record<string, [number, number]> = { ArrowUp: [0, 45], ArrowDown: [0, -45], ArrowLeft: [45, 0], ArrowRight: [-45, 0] };
        if (directions[event.key]) {
          event.preventDefault();
          const [x, y] = directions[event.key];
          setView(v => ({ ...v, x: v.x + x, y: v.y + y }));
        } else if (event.key === '+' || event.key === '-') zoom(event.key === '+' ? 1.22 : 1 / 1.22);
      }}>
      <div className="tree-canvas" style={{ width: graph.width, height: graph.height, transform: 'translate(' + view.x + 'px,' + view.y + 'px) scale(' + view.scale + ')' }}>
        <svg width={graph.width} height={graph.height} aria-hidden="true">
          {graph.nodes.map(node => {
            const p = node.parent;
            if (!p) return null;
            const x1 = p.x + nodeWidth, y1 = p.y + nodeHeight / 2, x2 = node.x, y2 = node.y + nodeHeight / 2;
            const mid = (x1 + x2) / 2;
            return <path key={node.distro.id} d={['M', x1, y1, 'C', mid, y1, mid, y2, x2, y2].join(' ')} fill="none" stroke="var(--accent)" opacity=".5" strokeWidth="1.1" />;
          })}
        </svg>
        {graph.nodes.map(({ distro, x, y, parent }) => <Link key={distro.id} className="tree-node" to={'/distributionen/' + distro.id} title={parent ? 'Basis: ' + parent.distro.name : distro.base}
          style={{ left: x, top: y, width: nodeWidth, height: nodeHeight }} onFocus={() => {
            const el = viewport.current;
            if (!el) return;
            el.scrollTop = 0;
            el.scrollLeft = 0;
            setView(v => {
              const itemX = v.x + x * v.scale;
              const itemY = v.y + y * v.scale;
              return itemX < 4 || itemY < 4 || itemX + nodeWidth * v.scale > el.clientWidth - 4 || itemY + nodeHeight * v.scale > el.clientHeight - 4
                ? { x: Math.max(8, el.clientWidth / 3) - x * v.scale, y: Math.max(8, el.clientHeight / 3) - y * v.scale, scale: v.scale } : v;
            });
          }}>
          <DistroLogo distro={distro} size={18} />{distro.name}
        </Link>)}
      </div>
    </div>
    <p id="tree-help" className="terminal-help">Ziehe die Fläche oder nutze die Pfeiltasten. Zoome mit den Schaltflächen oder mit Strg und Mausrad. Ein Klick auf den Namen öffnet das Profil. Linien zeigen die unmittelbare Projektbasis innerhalb dieser Sammlung.</p>
  </>;
}
