import { useState } from 'react';

export default function Resize() {
  const [width, setWidth] = useState(100);
  return (
    <>
      <div className="screen-track">
        <div className="screen" style={{ width: `${width}%` }} aria-hidden="true">
          <i className="screen-nav" />
          <div className="screen-grid">
            <i /><i /><i />
          </div>
        </div>
      </div>
      <input
        type="range"
        min="38"
        max="100"
        value={width}
        onChange={(e) => setWidth(Number(e.target.value))}
        aria-label="Resize the sample screen"
      />
    </>
  );
}
