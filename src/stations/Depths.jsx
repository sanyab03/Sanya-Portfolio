import { useState } from 'react';
import { motion as Motion } from 'framer-motion';

// A cross-section of the pond: the layers of a web app, surface to floor.
const LAYERS = [
  ['The screen', 'React, TypeScript'],
  ['The door', 'sign-in and roles'],
  ['The current', 'Python APIs'],
  ['The floor', 'SQL database'],
];

export default function Depths() {
  const [drop, setDrop] = useState(0);

  return (
    <button type="button" className="depths" onClick={() => setDrop(drop + 1)} aria-label="Drop a pebble">
      {LAYERS.map(([place, what], i) => (
        <span className="layer" key={place}>
          {drop > 0 && <i key={drop} className="ring" style={{ animationDelay: `${i * 0.45}s` }} />}
          <b>{place}</b>
          <em>{what}</em>
        </span>
      ))}
      {drop > 0 && (
        <Motion.span
          key={drop}
          className="pebble"
          initial={{ top: '4%' }}
          animate={{ top: ['4%', '88%', '88%', '4%'] }}
          transition={{ duration: 3.4, times: [0, 0.45, 0.6, 1], ease: 'easeInOut' }}
        />
      )}
      <span className="drop-label">{drop ? 'Drop another' : 'Drop a pebble'}</span>
    </button>
  );
}
