import React from 'react';
import '../styles/Projects.css';
import FoodWaste from '../assets/foodfolio.png';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { joinList } from '../utils';

const project = {
  title: 'FoodFolio',
  subtitle: 'Food waste management platform',
  points: [
    'Built a platform to address food waste, bringing food discovery, surplus donation and inventory management together.',
    'Designed user flows for food discovery and surplus food donation.',
    'Added recipe suggestions based on available ingredients using the TheMealDB API, helping users make use of food they had.',
    'Implemented authentication and state management for personalised interactions.',
  ],
  stack: ['JavaScript', 'React', 'REST APIs', 'HTML', 'CSS'],
  image: FoodWaste,
  link: 'https://foodfolioo.vercel.app/',
  github: 'https://github.com/sanyab03/FoodFolio',
};

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <h2 className="section-title">Projects</h2>

        <article className="project">
          <div className="project-media">
            <img src={project.image} alt={`${project.title} home page`} />
          </div>

          <div className="project-info">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-subtitle">{project.subtitle}</p>

            <ul className="project-points">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <p className="project-stack">
              Built with {joinList(project.stack)}.
            </p>

            <div className="project-links">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View project
                <FaArrowUpRightFromSquare aria-hidden="true" />
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                Source on GitHub
                <FaArrowUpRightFromSquare aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
