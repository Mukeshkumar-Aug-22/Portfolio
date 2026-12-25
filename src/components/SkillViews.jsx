import { ALL_SKILLS } from '../data/extra';
import { Icon } from './SkillFace';

const TS = 'M2 2h20v20H2zM6 10v2h3v7h2v-7h3v-2zM20 10h-4l-1 1v3l1 1h2v2h-3v2h4l1-1v-3l-1-1h-2v-2h3z';
const ROBOT = 'M11 2h2v4h-2zM4 7h16v13H4zM8 11v3h3v-3zM13 11v3h3v-3zM1 11h2v5H1zM21 11h2v5h-2z';
const CHAT = 'M3 3h18v14H9l-6 5z';
const PROMPT = 'M4 5l7 7-7 7-1.5-1.5L8 12 2.5 6.5zM12 17h9v2h-9z';
const PLUG = 'M7 2h2v5H7zM15 2h2v5h-2zM5 8h14v3a7 7 0 01-6 6.9V22h-2v-4.1A7 7 0 015 11z';

// Logos and colours come from your skills data
const skill = (name, note) => {
  const [, path, bg, fg] = ALL_SKILLS.find((s) => s[0] === name);
  return { name, note, path, bg, fg };
};
const own = (name, note, path, bg, fg) => ({ name, note, path, bg, fg });

export const GROUPS = [
  {
    name: 'Styling', text: 'Clean, responsive layouts that work on phones and laptops.',
    rows: [
      skill('CSS3', 'layout and animation'),
      skill('Tailwind CSS', 'utility-first styling'),
      skill('Bootstrap', 'ready-made components'),
    ],
  },
  {
    name: 'Web', text: 'Interactive interfaces built with React and JavaScript.',
    rows: [
      skill('HTML5', 'Semantic structure'),
      skill('CSS3', 'Responsive pages'),
      skill('JavaScript', 'ES6+ features'),
      own('TypeScript', 'Typed JavaScript', TS, '#2f6fdb', '#fff'),
      skill('React', 'Component-based UI'),
      skill('Redux', 'State management'),
    ],
  },
  {
    name: 'Server', text: 'APIs, data and sign-in for full stack apps.',
    rows: [
      skill('Node.js', 'JavaScript runtime'),
      skill('Express.js', 'Routes and middleware'),
      skill('MongoDB', 'Document database'),
      skill('REST APIs', 'Client and server communication'),
      skill('JWT', 'Secure sign-in'),
    ],
  },
  {
    name: 'AI', text: 'AI features inside web apps, using Gemini and OpenAI.',
    rows: [
      own('AI Agents', 'Tasks using AI tools', ROBOT, '#d9ef6b', '#24300a'),
      own('AI Chat', 'Conversation assistants', CHAT, '#2f4bd0', '#fff'),
      own('Prompt Engineering', 'Writing and refining', PROMPT, '#ffd15c', '#2b2000'),
      own('MCP', 'Connecting tools', PLUG, '#18181b', '#fff'),
      skill('Gemini API', 'Summaries and picks'),
      skill('OpenAI API', 'Language features'),
    ],
  },
];

function Badge({ row }) {
  return (
    <span className="sk-icon" style={{ background: row.bg, color: row.fg }}>
      <Icon path={row.path} />
    </span>
  );
}

const Label = ({ row }) => <span><b>{row.name}</b><small>{row.note}</small></span>;

// Stagger each entry
const delay = (i) => ({ animationDelay: `${150 + i * 70}ms` });

function Stylesheet({ group }) {
  return (
    <div className="sk-editor">
      <div className="sk-files"><span className="on">styles.css</span><span>tailwind.config.js</span></div>
      <div className="sk-code">
        {group.rows.map((row, i) => (
          <div className="sk-rule sk-in" key={row.name} style={delay(i)}>
            <div><Badge row={row} /><em>.{row.name.toLowerCase().replace(/\s|\d/g, '')}</em> {'{'}</div>
            <div className="sk-prop">use: <q>{row.note}</q>;</div>
            <div className="sk-prop">color: <s style={{ background: row.bg }} />{row.bg};</div>
            <div>{'}'}</div>
          </div>
        ))}
      </div>
      <div className="sk-status"><span>CSS</span><span>Flexbox, Grid, media queries</span></div>
    </div>
  );
}

function Browser({ group }) {
  return (
    <div className="sk-browser">
      <div className="sk-chrome">
        <i /><i /><i />
        <span>localhost:5173</span>
      </div>
      <div className="sk-page">
        <h3>Web apps</h3>
        <div className="sk-cards">
          {group.rows.map((row, i) => (
            <div className="sk-card sk-in" key={row.name} style={delay(i)}>
              <Badge row={row} /><Label row={row} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Server({ group }) {
  return (
    <div className="sk-term">
      <div className="sk-term-bar"><i /><i /><i /><span>mukesh@server: ~/api</span></div>
      <div className="sk-term-body">
        <div><em>$</em> npm run dev</div>
        {group.rows.map((row, i) => (
          <div className="sk-log sk-in" key={row.name} style={delay(i * 3)}>
            <Badge row={row} />
            <span><b>{row.name}</b><small>{row.note}</small></span>
            <strong>[ok]</strong>
          </div>
        ))}
        <div className="sk-in" style={delay(15)}>Server listening on port 5000</div>
        <div className="sk-in" style={delay(17)}><em>$</em> <span className="sk-cursor" /></div>
      </div>
    </div>
  );
}

function Assistant({ group }) {
  return (
    <div className="sk-chat">
      <div className="sk-head"><Badge row={group.rows[0]} /><span><b>AI assistant</b><small>Skills overview</small></span></div>
      <div className="sk-thread">
        <div className="sk-msg sk-me sk-in">Which AI skills do you bring?</div>
        <div className="sk-msg sk-in" style={delay(0)}>These are the ones I use in web apps:</div>
        <div className="sk-chips">
          {group.rows.map((row, i) => (
            <div className="sk-chip sk-in" key={row.name} style={delay(i + 1)}>
              <Badge row={row} /><Label row={row} />
            </div>
          ))}
        </div>
      </div>
      <div className="sk-compose" aria-hidden="true">Ask about a skill<span>↑</span></div>
    </div>
  );
}

export const VIEWS = [Stylesheet, Browser, Server, Assistant];


// Finished