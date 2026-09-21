import React from 'react';
import '../styles/Footer.css';
import {
  FaArrowUpRightFromSquare,
  FaArrowUp,
  FaEnvelope,
  FaLinkedinIn,
  FaGithub,
} from 'react-icons/fa6';
import Resume from '../assets/SanyaResume.pdf';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="custom-footer" id="contact">
      {/* Header */}
      <div className="footer-top">
        <div className="footer-section-number">
          <span>05</span>
          <p>Get in touch</p>
        </div>

        <p className="footer-availability">
          Open to opportunities
        </p>
      </div>

      {/* Main Contact */}
      <div className="footer-main">
        <div className="footer-content">
          <p className="footer-eyebrow">
            Let's work together
          </p>

          <h2 className="footer-title">
            Have something
            <br />
            <span>interesting?</span>
          </h2>

          <p className="footer-description">
            Whether it's a software engineering opportunity,
            a collaboration, or simply an interesting idea, 
            I'd love to hear from you.
          </p>

          <a
            href="mailto:sanya.bansal.bbb@gmail.com"
            className="footer-email"
          >
            <span>sanya.bansal.bbb@gmail.com</span>
            <FaArrowUpRightFromSquare />
          </a>

          <div className="footer-actions">
            <a
              href={Resume}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-resume"
            >
              View Resume
              <FaArrowUpRightFromSquare />
            </a>
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="footer-social-section">
        <p className="footer-social-label">
          Find me online
        </p>

        <div className="footer-socials">
          <a
            href="https://www.linkedin.com/in/sanyab03/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LinkedIn</span>
            <FaLinkedinIn />
          </a>

          <a
            href="https://github.com/sanyab03"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>GitHub</span>
            <FaGithub />
          </a>

          <a href="mailto:sanya.bansal.bbb@gmail.com">
            <span>Email</span>
            <FaEnvelope />
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Sanya Bansal
        </p>

        <p className="footer-built">
          Designed & built with intention.
        </p>

        <button
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
}

