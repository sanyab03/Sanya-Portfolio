import React from 'react';
import '../styles/Skills.css';

const skillGroups = [
  {
    title: 'Languages',
    skills: ['Java', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'Oracle SQL'],
  },
  {
    title: 'APIs & AI',
    skills: [
      'REST APIs',
      'OpenAI API',
      'Prompt Engineering',
      'AI-Assisted Development',
    ],
  },
  {
    title: 'Developer Tools',
    skills: [
      'Git',
      'GitHub',
      'Linux',
      'IntelliJ IDEA',
      'VS Code',
      'Cursor',
    ],
  },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-header">
        <span className="section-number">04</span>

        <div>
          <p className="skills-eyebrow">What I work with</p>
          <h2 className="skills-section-title">Skills</h2>
        </div>
      </div>

      <div className="skills-list">
        {skillGroups.map((group, index) => (
          <div className="skills-row" key={group.title}>
            <div className="skills-category">
              <span className="skills-index">
                0{index + 1}
              </span>

              <h3>{group.title}</h3>
            </div>

            <div className="skills-items">
              {group.skills.map((skill) => (
                <span className="skill-item" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}