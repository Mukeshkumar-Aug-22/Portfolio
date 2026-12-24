import { useState } from 'react';

const OPTIONS = ['Auto', 'Carousels', 'Rings', 'Grids', 'Rolls', 'Fields', 'Reveals', 'Trails'];

export default function MotionSelect({ mode, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="select"
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}
    >
      {open && (
        <div className="menu">
          {OPTIONS.map((name, i) => (
            <button
              key={name}
              className={mode === i - 1 ? 'chosen' : ''}
              onClick={() => { onChange(i - 1); setOpen(false); }}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      <button className="ctl" aria-expanded={open} onClick={() => setOpen(!open)}>
        {OPTIONS[mode + 1]} ▾
      </button>
    </div>
  );
}