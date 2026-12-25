import { useState } from 'react';

const rupees = (v) => `₹${v.toLocaleString('en-IN')}`;

// Sample prices for the visual
const DEALS = [['🎧', [1799, 1499, 1649]], ['⌚', [2299, 2499, 2199]], ['👟', [999, 1199, 1099]]];

export function Deal() {
  const [race, setRace] = useState({ n: 0, run: 0 });
  const [icon, prices] = DEALS[race.n];
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  return (
    <div className="pj-race">
      <div className="pj-picks">
        {DEALS.map(([emoji], n) => (
          <button key={emoji} aria-label={`Race product ${n + 1}`} aria-pressed={n === race.n}
            onClick={() => setRace((r) => ({ n, run: r.run + 1 }))}>{emoji}</button>
        ))}
      </div>
      <div key={race.run} className="pj-lanes">
        {prices.map((price, i) => (
          <div key={i} className={price === low ? 'pj-lane win' : 'pj-lane'} style={{ '--to': `${30 + (70 * (high - price)) / (high - low)}%` }}>
            <small>Store {'ABC'[i]}</small>
            <div className="pj-track">
              <span className="pj-runner">{icon}<b>{rupees(price)}</b></span>
            </div>
            {price === low && <span className="pj-crown">👑</span>}
          </div>
        ))}
        <div className="pj-save">You save {rupees(high - low)}
          {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--r': `${i * 30}deg`, background: `hsl(${i * 30} 95% 65%)` }} />)}
        </div>
      </div>
      <button className="pj-go" onClick={() => setRace((r) => ({ ...r, run: r.run + 1 }))}>Race again</button>
    </div>
  );
}

const USERS = ['You', 'Friend'];

function Phone({ user, log, onSend }) {
  const [text, setText] = useState('');
  const send = () => {
    if (!text.trim()) return;
    onSend(user, text.trim());
    setText('');
  };
  return (
    <div className="pj-mobile">
      <div className="pj-name"><i />{USERS[user]}</div>
      <div className="pj-msgs" aria-live="polite">
        {log.slice(-5).map((m) => (
          <div key={m.id} className={m.from === user ? 'out' : 'in'}>{m.text}</div>
        ))}
      </div>
      <div className="pj-write">
        <input aria-label={`Message from ${USERS[user]}`} placeholder="Type here" maxLength={80} value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') send(); }} />
        <button aria-label={`Send as ${USERS[user]}`} onClick={send}>➤</button>
      </div>
    </div>
  );
}

export function Chat() {
  const [log, setLog] = useState([{ id: 0, from: 1, text: 'Hi! Send me something 👋' }]);
  const onSend = (from, text) => setLog((l) => [...l, { id: l.length, from, text }]);
  return (
    <div className="pj-duo">
      {USERS.map((name, user) => <Phone key={name} user={user} log={log} onSend={onSend} />)}
    </div>
  );
}

const GOODS = [['🎧', 1499], ['⌚', 2299], ['👟', 999]];

export function Shop() {
  const [cart, setCart] = useState({ count: 0, total: 0, last: 0 });
  const add = (i) => setCart((c) => ({ count: c.count + 1, total: c.total + GOODS[i][1], last: i }));
  return (
    <>
      {GOODS.map(([icon, price], i) => (
        <button key={icon} className="pj-item" style={{ left: `${5 + i * 31.5}%`, animationDelay: `${-i}s` }} onClick={() => add(i)}>
          <span>{icon}</span>{rupees(price)}
        </button>
      ))}
      {cart.count > 0 && (
        <span key={cart.count} className="pj-drop" style={{ left: `${18.5 + cart.last * 31.5}%`, top: '18%' }}>{GOODS[cart.last][0]}</span>
      )}
      <div className="pj-bag">
        <div key={cart.count}>🛍️</div>
        <b>{rupees(cart.total)}</b>
      </div>
      <div className="pj-hint">Tap a product to drop it in the bag.</div>
    </>
  );
}
