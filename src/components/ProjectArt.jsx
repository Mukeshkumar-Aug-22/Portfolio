import { useState } from 'react';

const STORES = [['Store A', '88%', 'row'], ['Store B', '54%', 'row best'], ['Store C', '72%', 'row']];
const REPLIES = ['Looks great!', 'Reply received instantly ⚡', 'Shipping it ✅'];
const PRODUCTS = [['🎧', 1499], ['⌚', 2299], ['👟', 999]];

export function Deal() {
  const [run, setRun] = useState(0);
  return (
    <>
      <b>Wireless headphones</b>
      {STORES.map(([store, width, cls]) => (
        <div key={store} className={cls}>{store}<i key={run} style={{ '--w': width }} /></div>
      ))}
      <button onClick={() => setRun(run + 1)}>Compare again</button>
    </>
  );
}

export function Chat() {
  const [sent, setSent] = useState(0);
  return (
    <>
      <div className="log">
        <em>Is the build live?</em>
        <em className="me">Yes, just deployed 🚀</em>
        {Array.from({ length: sent }, (_, i) => (
          <em key={i} className={i % 2 ? 'me' : ''}>{REPLIES[i % REPLIES.length]}</em>
        ))}
      </div>
      <button onClick={() => setSent(sent + 1)}>Send a message</button>
    </>
  );
}

export function Shop() {
  const [total, setTotal] = useState(0);
  return (
    <>
      <div className="items">
        {PRODUCTS.map(([icon, price]) => (
          <button key={price} onClick={() => setTotal((t) => t + price)}>
            {icon}<br />₹{price.toLocaleString('en-IN')}
          </button>
        ))}
      </div>
      <b>Cart total ₹<output>{total.toLocaleString('en-IN')}</output></b>
      <small>Tap a product to add it</small>
    </>
  );
}
