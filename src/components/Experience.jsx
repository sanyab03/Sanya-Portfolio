import React from 'react';
import '../styles/Experience.css';
import { joinList } from '../utils';

import AmdocsLogo from '../assets/amdocs.png';
import CelestAiLogo from '../assets/celestai.png';
import EducareLogo from '../assets/Educare.png';

const experienceData = [
  {
    id: 'amdocs',
    role: 'Software Developer',
    duration: 'August 2025 to present',
    company: 'Amdocs',
    current: true,
    description:
      'Work across debugging, internal tools, and application support, turning reported issues into reproducible problems and actionable fixes.',
    highlights: [
      'Investigate and reproduce issues using SQL and Linux, helping identify root causes and validate fixes.',
      'Build and improve React-based internal tools while working with developers to enhance existing workflows.',
      'Use AI-assisted development and prompt-driven workflows to support troubleshooting, code understanding, and development tasks.',
    ],
    skills: ['React', 'SQL', 'Linux', 'Java', 'AI-Assisted Development'],
    image: AmdocsLogo,
    darkLogo: true,
  },
  {
    id: 'celesti',
    role: 'Frontend Developer Intern',
    duration: 'Dec 2024 to Feb 2025',
    company: 'Celesti Ai',
    description:
      'Built responsive web experiences across the company website and Music Room platform, translating designs into reusable interfaces.',
    highlights: [
      'Developed responsive interfaces using React, Next.js, and Tailwind CSS.',
      'Converted Figma designs into reusable and maintainable frontend components.',
      'Worked with the team to refine interfaces and deliver consistent user-focused experiences.',
    ],
    skills: ['Tailwind CSS', 'React', 'Next.js', 'JavaScript'],
    image: CelestAiLogo,
  },
  {
    id: 'grow4tech',
    role: 'Frontend Developer Intern',
    duration: 'Apr 2024 to Sep 2024',
    company: 'Educare Grow4tech Technologies',
    description:
      'Developed responsive interfaces for web-based rental and e-commerce applications, connecting frontend experiences with real application data.',
    highlights: [
      'Built responsive interfaces using JavaScript, React, and CSS from design mockups.',
      'Integrated REST APIs to connect frontend components with application data.',
      'Collaborated with backend developers to improve usability and create consistent user experiences.',
    ],
    skills: ['JavaScript', 'CSS3', 'React', 'REST APIs'],
    image: EducareLogo,
  },
];

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="wrap experience-grid">
        <div className="experience-head">
          <h2 className="section-title">Experience</h2>
          <p className="experience-lede">
            From frontend internships to building software full time.
          </p>
        </div>

        <ol className="roles">
          {experienceData.map((exp) => (
            <li
              className={`role${exp.current ? ' role--current' : ''}`}
              key={exp.id}
            >
              <p className="role-when">{exp.duration}</p>

              <div className="role-head">
                <div
                  className={`role-logo${exp.darkLogo ? ' role-logo--dark' : ''}`}
                >
                  <img src={exp.image} alt="" />
                </div>
                <div>
                  <h3 className="role-title">{exp.role}</h3>
                  <p className="role-company">{exp.company}</p>
                </div>
              </div>

              <p className="role-intro">{exp.description}</p>

              <ul className="role-points">
                {exp.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <p className="role-stack">
                Worked with {joinList(exp.skills)}.
              </p>
            </li>
          ))}
        </ol>
      </div>

      <svg
        className="shore shore--to-light"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 60V32C180 4 340 56 560 30S960 2 1160 30 1340 40 1440 24V60Z"
          fill="#e8f0e7"
        />
      </svg>
    </section>
  );
}
