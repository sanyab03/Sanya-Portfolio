import { useState } from 'react';

/*
  One chapter of the story. Every chapter reads the same way:
  what it was on the left, something to try on the right.
*/
export default function Chapter({ id, where, title, summary, points, tools, demos }) {
  const [active, setActive] = useState(0);

  return (
    <section className="chapter" id={id} data-dock>
      <div className="story">
        <p className="where">{where}</p>
        <h2>{title}</h2>
        <p className="summary">{summary}</p>
        <ul className="points">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="tools">Built with {tools}</p>
      </div>

      <div className="panel">
        <div className="tabs" role="group" aria-label={`Demos for ${title}`}>
          {demos.map((d, i) => (
            <button type="button" key={d.label} aria-pressed={i === active} onClick={() => setActive(i)}>
              {d.label}
            </button>
          ))}
        </div>
        <p className="try">{demos[active].how}</p>
        {demos.map((d, i) => (
          <div className="toy" key={d.label} hidden={i !== active}>
            <d.Demo />
          </div>
        ))}
      </div>
    </section>
  );
}
