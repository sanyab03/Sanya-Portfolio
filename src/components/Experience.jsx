import React from 'react';
import '../styles/Experience.css';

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
    highlights: [
      'Identified usability, documentation and security gaps in a legacy portal and took initiative to develop a more maintainable replacement using React and SharePoint.',
      'Built the internal portal to bring operational information for different customer environments into one place, serving about 500 users.',
      'Integrated Microsoft SSO, role-based access control (RBAC) and audit logging to strengthen access management and accountability.',
      'Identified repetitive steps in issue reproduction and developed an MCP integration with Cursor, enabling engineers to trigger the workflow in a few actions.',
      'Investigated production issues using application logs, Linux and Oracle SQL to trace root causes.',
    ],
    image: AmdocsLogo,
    darkLogo: true,
  },
  {
    id: 'celesti',
    role: 'Frontend Developer Intern',
    duration: 'Dec 2024 to Feb 2025',
    company: 'Celesti AI',
    highlights: [
      'Developed 15+ reusable React and Next.js components, improving consistency across product pages.',
      'Translated design requirements into responsive interfaces, improving usability across screen sizes.',
      'Integrated REST APIs to enable dynamic content and user interactions.',
    ],
    image: CelestAiLogo,
  },
  {
    id: 'grow4tech',
    role: 'Frontend Developer Intern',
    duration: 'Apr 2024 to Sep 2024',
    company: 'Educare Grow4tech Technologies',
    highlights: [
      'Built responsive interfaces for a product-based web application, focusing on usability and cross-browser compatibility.',
      'Improved UI components and integrated REST APIs to support dynamic application functionality.',
    ],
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
            From frontend internships to building internal tools at Amdocs.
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

              <ul className="role-points">
                {exp.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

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
