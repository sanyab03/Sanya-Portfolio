import React from 'react';
import Resume from '../assets/SanyaResume.pdf';
import ProfileImage from '../assets/profile.jpeg';
import '../styles/Home.css';

export default function Home() {
  return (
    <section className="hero" id="home">

      {/* NAVBAR */}

      <nav className="hero-nav">
        <a href="#home" className="logo">
          SB<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}

      <div className="hero-content">

        <div className="hero-text">

          <div className="hero-intro">
            <span className="hero-line"></span>
            <p>SOFTWARE ENGINEER</p>
          </div>

          <h1>
            Sanya
            <br />
            Bansal<span>.</span>
          </h1>

          <p className="hero-description">
            I build practical web applications and
            <br />
            AI-powered products.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View my work
              <span>↗</span>
            </a>

            <a
              href={Resume}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              Resume
              <span>↗</span>
            </a>
          </div>

        </div>

        {/* PROFILE IMAGE */}

        <div className="hero-image-area">
          <div className="hero-image-number">
            <span>01</span>
            <span>PROFILE</span>
          </div>

          <div className="hero-image-frame">
            <img
              src={ProfileImage}
              alt="Sanya Bansal"
            />
          </div>

          <div className="hero-image-caption">
            <span>Based in</span>
            <strong>New Delhi, India</strong>
          </div>
        </div>

      </div>

      {/* BOTTOM */}

      <div className="hero-bottom">
        <span>Currently @ Amdocs</span>

        <div className="social-links">
          <a
            href="https://github.com/sanyab03"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/sanyab03/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

    </section>
  );
}