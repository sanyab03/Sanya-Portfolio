import React from 'react';
import '../styles/Projects.css';
import FoodWaste from '../assets/foodfolio.png';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { joinList } from '../utils';

const projectData = [
  {
    id: 'foodfolio',
    title: 'FoodFolio',
    subtitle: 'Food waste reduction platform',
    description:
      'What started as a simple food-management idea became a platform for tracking inventory, finding recipes from available ingredients, and connecting surplus food with donation workflows.',
    stack: ['JavaScript', 'React', 'REST APIs', 'HTML5', 'CSS3'],
    image: FoodWaste,
    link: 'https://foodfolioo.vercel.app/',
    github: 'https://github.com/sanyab03/FoodFolio',
  },
  {
    id: 'bugsense-ai',
    title: 'BugSense AI',
    subtitle: 'AI-powered bug tracking and reproduction system',
    description:
      'A developer-focused tool that turns messy bug reports into structured technical analysis, helping surface reproduction steps, possible root causes, and suggested fixes with AI.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'OpenAI API', 'REST APIs'],
    github: 'https://github.com/sanyab03/bugsense-ai',
  },
];

function Rings() {
  return (
    <svg
      className="project-rings"
      viewBox="0 0 400 300"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      {[24, 52, 84, 120, 160, 204, 252].map((r, i) => (
        <circle
          key={r}
          cx="200"
          cy="150"
          r={r}
          fill="none"
          stroke="#e8f0e7"
          strokeOpacity={0.5 - i * 0.055}
          strokeWidth="1.2"
        />
      ))}
      <circle cx="200" cy="150" r="7" fill="#ff6b3d" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <h2 className="section-title">Projects</h2>

        <div className="project-list">
          {projectData.map((project, index) => (
            <article
              className={`project${index % 2 ? ' project--flip' : ''}`}
              key={project.id}
            >
              <div className="project-media">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} home page`}
                  />
                ) : (
                  <Rings />
                )}
              </div>

              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-description">{project.description}</p>
                <p className="project-stack">
                  Built with {joinList(project.stack)}.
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
                      <FaArrowUpRightFromSquare aria-hidden="true" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Source on GitHub
                      <FaArrowUpRightFromSquare aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
