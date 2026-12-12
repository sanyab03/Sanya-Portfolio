import React from 'react';
import '../styles/About.css';

const education = [
  {
    school: 'Vivekananda Institute of Professional Studies, New Delhi',
    detail: 'B.Tech, CGPA 8.43',
    years: '2021 to 2025',
  },
  {
    school: "Queen's Convent School, New Delhi",
    detail: 'CBSE, Class XII',
    years: '2021',
  },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <h2 className="section-title">About</h2>

        <div className="about-body">
          <p className="about-summary">
            I'm a software developer at Amdocs who builds internal tools and
            user-facing web applications. I found usability, documentation and
            security gaps in a legacy tool and took the initiative to build a
            better alternative. I'm now looking for an Associate Product
            Manager role where I can combine technical depth with a focus on
            user problems.
          </p>

          <h3 className="about-subhead">Education</h3>

          <ul className="education">
            {education.map((item) => (
              <li key={item.school}>
                <div>
                  <p className="education-school">{item.school}</p>
                  <p className="education-detail">{item.detail}</p>
                </div>
                <p className="education-years">{item.years}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
