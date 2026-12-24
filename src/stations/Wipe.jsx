import { useState } from 'react';

function Card({ sketch }) {
  return (
    <div className={`card ${sketch ? 'card--sketch' : 'card--built'}`} aria-hidden="true">
      <i className="card-pic" />
      <i className="card-h">{sketch ? 'Heading' : 'Lotus garden'}</i>
      <i className="card-t">{sketch ? 'Body text' : 'Open every morning'}</i>
      <i className="card-b">{sketch ? 'Button' : 'Visit'}</i>
    </div>
  );
}

export default function Wipe() {
  const [split, setSplit] = useState(0);
  return (
    <>
      <div className="wipe" style={{ '--split': `${split}%` }}>
        <Card sketch />
        <Card />
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Slide from design to built component"
      />
    </>
  );
}
