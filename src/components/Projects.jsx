import React from 'react';
import '../styles/Projects.css';
import FoodWaste from '../assets/foodfolio.png';
import { FaArrowRight } from 'react-icons/fa';

const projectData = [
  {
    id: 'foodfolio',
    heading: 'F O O D\nW A S T E\nM A N A G E M E N T\nP L A T F O R M',
    description:
      'Foodfolio streamlines food management with surplus donations, inventory tracking, recipe organization, and meal planning, promoting efficiency, reducing waste, and sustainability.',
    image: FoodWaste,
    link: 'https://foodfolioo.vercel.app/',
  },
  {
    id: 'bugsense-ai',
    heading: 'B U G\nS E N S E\nA I',
    description:
      'BugSense AI helps developers report, track, and manage bugs more efficiently with AI-powered analysis and smart suggestions. Simplify bug management and resolve issues faster.',
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-section-title">Projects</h2>

      {projectData.map((project) => (
        <div className="project-item" key={project.id}>
          <div className="projects-content">
            <h1 className="project-heading">
              {project.heading.split('\n').map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </h1>

            <p className="project-description">
              {project.description}
            </p>
          </div>

          {(project.image || project.link) && (
            <div className="projects-image-wrapper">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-circle"
                >
                  <FaArrowRight />
                </a>
              )}

              {project.image && (
                <div className="project-image-card">
                  <img src={project.image} alt="project preview" />
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}