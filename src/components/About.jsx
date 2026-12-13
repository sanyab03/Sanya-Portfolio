import React from 'react';
import '../styles/About.css';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <h2 className="section-title">About</h2>

        <div className="about-body">
          <p className="about-statement">
            I like finding what's quietly broken in a tool, then building the
            version people actually want to use.
          </p>

          <div className="about-text">
            <p>
              At Amdocs I noticed a legacy portal with gaps in usability,
              documentation and security. So I built its replacement: one
              place for operational information that about 500 people now use,
              with proper sign-in, access control and an audit trail.
            </p>
            <p>
              The part I enjoy most is working out what a person is really
              stuck on before deciding what to build. That's why I'm looking
              at product roles, where I can pair that instinct with a
              technical background.
            </p>
            <p className="about-aside">
              Outside work I read, pick up new hobbies, and follow whatever
              I'm curious about that week.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
