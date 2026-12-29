import { useState } from 'react';
import './DealRadar.css';

const ITEMS = [
  ['🎧', [1799, 1499, 1649]],
  ['⌚', [2299, 2499, 2149]],
  ['👟', [999, 1149, 1099]],
];
const SPOTS = [[24, 27], [77, 42], [38, 78]];
const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;

export default function DealRadar() {
  const [item, setItem] = useState(0);
  const [store, setStore] = useState(null);
  const [icon, prices] = ITEMS[item];
  const best = prices.indexOf(Math.min(...prices));
  const chosen = store ?? best;
  const saving = Math.max(...prices) - prices[chosen];

  return (
    <div className="dr">
      <div className="dr-picks">
        {ITEMS.map(([emoji], i) => (
          <button key={emoji} aria-pressed={i === item} onClick={() => { setItem(i); setStore(null); }}>
            {emoji}
          </button>
        ))}
      </div>

      <div className="dr-stage">
        <div className="dr-radar" key={item}>
          <i className="dr-sweep" />
          <span className="dr-core">{icon}</span>
          {prices.map((price, i) => (
            <button
              key={i}
              className={`dr-blip${i === best ? ' best' : ''}${i === chosen ? ' on' : ''}`}
              style={{ left: `${SPOTS[i][0]}%`, top: `${SPOTS[i][1]}%`, '--d': `${0.3 + i * 0.35}s` }}
              onClick={() => setStore(i)}
            >
              <small>Store {'ABC'[i]}</small>{rupees(price)}
            </button>
          ))}
        </div>
      </div>

      <p className="dr-result" aria-live="polite">
        {chosen === best
          ? <>🏆 Best deal. You save <b>{rupees(saving)}</b></>
          : <><b>{rupees(prices[chosen] - prices[best])}</b> more than the best deal</>}
      </p>
    </div>
  );
}