import { Link } from 'react-router-dom';
import { CodeBlock } from './ui';

export const dailyCommands = [
  { name: 'printf', description: 'Print text using a format string.', example: "printf '%s\\n' 'Hello, Linux'", output: 'Hello, Linux' },
  { name: 'pwd', description: 'Print your current working directory.', example: 'cd /tmp && pwd -L', output: '/tmp' },
  { name: 'head', description: 'Print the first lines of input.', example: "printf '%s\\n' alpha beta gamma | head -n 2", output: 'alpha\nbeta' },
  { name: 'uname', description: 'Print the kernel name.', example: 'uname -s', output: 'Linux' },
  { name: 'tail', description: 'Print the final lines of input.', example: "printf '%s\\n' alpha beta gamma | tail -n 1", output: 'gamma' },
  { name: 'cut', description: 'Extract selected fields from each input line.', example: "printf '%s\\n' 'Linux:kernel' | cut -d: -f2", output: 'kernel' },
  { name: 'wc', description: 'Count words, lines or bytes. The -w option counts words.', example: "printf '%s\\n' 'Hello Linux' | wc -w", output: '2' },
  { name: 'sort', description: 'Sort input lines. LC_ALL=C selects byte order.', example: "printf '%s\\n' mint arch debian | LC_ALL=C sort", output: 'arch\ndebian\nmint' },
];

export default function DailyCommand() {
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  const command = dailyCommands[day % dailyCommands.length];
  return <section className="content-section panel" aria-labelledby="daily-title">
    <div className="section-head"><h2 id="daily-title">Command of the Day</h2><Link className="text-link" to={'/befehle?q=' + command.name}>Command Library</Link></div>
    <p><code>{command.name}</code> · {command.description}</p>
    <CodeBlock code={command.example} label="Example" english />
    <p className="filter-count">Expected output</p>
    <pre className="daily-output"><code>{command.output}</code></pre>
  </section>;
}
