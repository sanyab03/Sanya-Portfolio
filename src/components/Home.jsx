import React, { useState } from 'react';
import Resume from '../assets/SanyaResume.pdf';
import ProfileImage from '../assets/profile.jpeg';
import Pond from './Pond';
import '../styles/Home.css';

export default function Home() {
  const [touched, setTouched] = useState(false);

  return (
    <>
      <header className="site-nav">
        <div className="site-nav-inner">
          <a href="#home" className="logo" aria-label="Sanya Bansal, back to top">
            SB<span className="logo-dot" />
          </a>

          <nav className="nav-links" aria-label="Sections">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section
        className="hero"
        id="home"
        onPointerDown={() => setTouched(true)}
      >
        <Pond koi={3} pads keepClear={0.45} />

        <div className="hero-main">
          <div className="hero-text">
            <h1 className="hero-name">Sanya Bansal</h1>

            <p className="hero-lede">
              I turn messy problems into tools people actually enjoy using.
            </p>
            <p className="hero-role">
              Software developer and product enthusiast.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-solid">
                View my work
              </a>
              <a
                href={Resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line"
              >
                Resume
              </a>
            </div>
          </div>

          <figure className="hero-portrait">
            <img src={ProfileImage} alt="Sanya Bansal" />
            <figcaption>Based in Gurgaon</figcaption>
          </figure>
        </div>

        <div className="hero-bottom">
          <p className="hero-status">Currently at Amdocs</p>

          <p className={`hero-hint${touched ? ' is-hidden' : ''}`}>
            Tap the water
          </p>

          <div className="hero-social">
            <a
              href="https://github.com/sanyab03"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sanyab03/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
