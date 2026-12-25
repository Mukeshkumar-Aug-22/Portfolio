import { useEffect, useState } from 'react';

export default function Backtotop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== last) setShow(y < last && y > 400);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <button id="top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      Back to top ↑
    </button>
  );
}