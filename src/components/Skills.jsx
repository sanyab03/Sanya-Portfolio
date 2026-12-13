import React from 'react';
import '../styles/Skills.css';
import { joinList } from '../utils';

const skillGroups = [
  {
    title: 'Product',
    skills: ['User Problem Analysis', 'Requirements Analysis', 'Usability Improvement'],
  },
  { title: 'Data', skills: ['SQL', 'MySQL', 'Oracle SQL'] },
  {
    title: 'Technical',
    skills: [
      'Java',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'HTML',
      'CSS',
      'REST APIs',
      'SharePoint',
    ],
  },
  {
    title: 'AI',
    skills: ['OpenAI API', 'Prompt Engineering', 'AI-Assisted Development'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Linux', 'IntelliJ IDEA', 'VS Code', 'Cursor'],
  },
];

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <svg
        className="shore shore--from-light"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 0H1440V26C1300 52 1180 6 960 30S560 58 360 28 120 8 0 32Z"
          fill="#e8f0e7"
        />
      </svg>

      <div className="wrap skills-grid">
        <h2 className="section-title">Skills</h2>

        <dl className="skills-list">
          {skillGroups.map((group) => (
            <div className="skills-row" key={group.title}>
              <dt>{group.title}</dt>
              <dd>{joinList(group.skills)}.</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
