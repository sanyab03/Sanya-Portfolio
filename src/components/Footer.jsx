import React from 'react';
import '../styles/Footer.css';
import Pond from './Pond';
import Resume from '../assets/SanyaResume.pdf';

const EMAIL = 'sanya.bansal.bbb@gmail.com';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="contact" id="contact">
      <Pond koi={2} pads={false} />

      <div className="wrap contact-inner">
        <p className="contact-status">
          <span className="contact-dot" aria-hidden="true" />
          Open to Associate Product Manager roles
        </p>

        <h2 className="contact-title">Have something interesting?</h2>

        <p className="contact-text">
          Whether it's an Associate Product Manager role, a collaboration, or
          simply an interesting idea, I'd love to hear from you.
        </p>

        <a href={`mailto:${EMAIL}`} className="contact-email">
          {EMAIL}
        </a>

        <div className="contact-links">
          <a href={Resume} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <a
            href="https://www.linkedin.com/in/sanyab03/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/sanyab03"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>

        <div className="contact-bottom">
          <p>© {new Date().getFullYear()} Sanya Bansal</p>
          <button type="button" onClick={scrollToTop}>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
