import React from 'react';
import '../styles/Projects.css';
import FoodWaste from '../assets/foodfolio.png';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';


const projectData = [
  {
    id: 'foodfolio',
    number: '02',
    title: 'FoodFolio',
    subtitle: 'Food Waste Reduction Platform',
    description:
      'What started as a simple food-management idea became a platform for tracking inventory, finding recipes from available ingredients, and connecting surplus food with donation workflows.',
    stack: 'JavaScript · React · REST APIs · HTML5 · CSS3',
    image: FoodWaste,
    link: 'https://foodfolioo.vercel.app/',
    github: 'https://github.com/sanyab03/FoodFolio',
  },
  {
    id: 'bugsense-ai',
    number: '01',
    title: 'BugSense AI',
    subtitle: 'AI-Powered Bug Tracking & Reproduction System',
    description:
      'A developer-focused tool that turns messy bug reports into structured technical analysis helping surface reproduction steps, possible root causes, and suggested fixes with AI.',
    stack: 'Java · Spring Boot · MySQL · OpenAI API · REST APIs',
    github: 'https://github.com/sanyab03/bugsense-ai',
  },
];


export default function Projects() {
return ( <section className="projects-section" id="projects"> <div className="projects-header"> <span className="section-number">03</span>

    <div>
      <p className="projects-eyebrow">Selected work</p>
      <h2 className="projects-section-title">Projects</h2>
    </div>
  </div>

  <div className="projects-list">
    {projectData.map((project) => (
      <article className="project-item" key={project.id}>
        <div className="project-number">
          {project.number}
        </div>

        <div className="project-main">
          <div className="project-info">
            <p className="project-subtitle">
              {project.subtitle}
            </p>

            <h3 className="project-title">
              {project.title}
            </h3>

            <p className="project-description">
              {project.description}
            </p>

            <p className="project-stack">
              {project.stack}
            </p>

            <div className="project-links">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View project
                  <FaArrowUpRightFromSquare />
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link project-link-secondary"
                >
                  GitHub
                  <FaArrowUpRightFromSquare />
                </a>
              )}
            </div>
          </div>

          {project.image && (
            <div className="project-image-wrapper">
              <div className="project-image-card">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                />
              </div>
            </div>
          )}
        </div>
      </article>
    ))}
  </div>
</section>


);
}
