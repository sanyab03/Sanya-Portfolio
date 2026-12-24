// Skills as lily pads floating on the stream. Each group has its own lotus.
const GROUPS = [
  ['Interfaces', ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3']],
  ['Behind the screen', ['Python', 'REST APIs', 'SQL', 'MySQL', 'Oracle SQL', 'Linux']],
  ['AI and tools', ['OpenAI API', 'Prompt engineering', 'AI-assisted coding', 'Git', 'GitHub', 'Cursor', 'VS Code', 'IntelliJ IDEA']],
];

function Lotus() {
  return (
    <svg className="lotus" viewBox="-30 -30 60 36" aria-hidden="true">
      {[-70, 70, -36, 36, 0].map((angle) => (
        <path key={angle} d="M0 0C-11-9-8-20 0-28C8-20 11-9 0 0Z" transform={`rotate(${angle})`} />
      ))}
    </svg>
  );
}

export default function Skills() {
  return (
    <section className="skills" id="skills" data-dock>
      <h2>What I work with</h2>
      {GROUPS.map(([name, list], g) => (
        <div className="patch" key={name}>
          <h3>
            <Lotus />
            {name}
          </h3>
          <ul>
            {list.map((skill, i) => (
              <li key={skill} style={{ '--i': i + g * 3, '--turn': `${150 + ((i * 23 + g * 17) % 60)}deg` }}>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="study">
        B.Tech, Vivekananda Institute of Professional Studies, 2021 to 2025. CGPA 8.43.
      </p>
    </section>
  );
}
