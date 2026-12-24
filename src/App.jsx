import { useState } from 'react';
import Pond from './components/Pond';
import Stream from './components/Stream';
import Chapter from './components/Chapter';
import Skills from './components/Skills';
import ThemeToggle from './components/ThemeToggle';
import Depths from './stations/Depths';
import Wipe from './stations/Wipe';
import Resize from './stations/Resize';
import Cook from './stations/Cook';
import Resume from './assets/SanyaResume.pdf';
import portrait from './assets/profile.jpeg';

const EMAIL = 'sanya.bansal.bbb@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/sanyab03/';
const GITHUB = 'https://github.com/sanyab03';

const out = { target: '_blank', rel: 'noopener noreferrer' };

const CHAPTERS = [
  {
    id: 'amdocs',
    nav: 'Amdocs',
    where: 'Aug 2025 to now',
    title: 'Software Developer at Amdocs',
    summary: 'I build and improve web applications, from the screen people use to the data behind it.',
    points: [
      'Front end, APIs and database work',
      'Secure sign-in and role-based access',
      'AI-assisted development in my daily workflow',
    ],
    tools: 'React, TypeScript, Python and SQL',
    demos: [{ label: 'Under the surface', how: 'Drop a pebble and follow one request down through the layers I work on.', Demo: Depths }],
  },
  {
    id: 'interns',
    nav: 'Internships',
    where: 'Celesti AI and Educare Grow4tech, 2024 to 2025',
    title: 'Frontend internships',
    summary: 'I turned designs into responsive interfaces that work across browsers and screens.',
    points: [
      '20+ Figma designs converted to React',
      '15+ reusable UI components',
      '3 production web apps and 6+ REST APIs',
    ],
    tools: 'React, Next.js and Tailwind CSS',
    demos: [
      { label: 'Design to code', how: 'Drag the slider right to turn the design into a real component.', Demo: Wipe },
      { label: 'Responsive', how: 'Drag the slider to squeeze the screen.', Demo: Resize },
    ],
  },
  {
    id: 'food',
    nav: 'FoodFolio',
    where: 'My own project',
    title: 'FoodFolio',
    summary: 'A platform that helps people waste less food.',
    points: [
      'Track what you have at home',
      'Find recipes for those ingredients',
      'Donate what you will not use',
    ],
    tools: 'React, Axios and TheMealDB API',
    demos: [{ label: 'Find a recipe', how: 'Pick an ingredient you have at home.', Demo: Cook }],
  },
];

export default function App() {
  const [fed, setFed] = useState(0);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <>
      <header className="nav">
        <a href="#top" className="logo" aria-label="Sanya Bansal, back to top">SB<span /></a>
        <nav>
          <a href="#skills">Skills</a>
          <a href={Resume} {...out}>Resume</a>
          <a href="#contact">Say hello</a>
          <ThemeToggle />
        </nav>
      </header>

      <div className="hero" id="top">
        <Pond koi={3} calm onEat={() => setFed((n) => n + 1)} />
        <div className="hero-text">
          <img className="portrait" src={portrait} alt="Sanya Bansal" />
          <h1>Sanya Bansal</h1>
          <p className="claim">I build web experiences that feel easy to use.</p>
          <p>Software engineer who likes both sides of an app: what you see and what makes it work.</p>
          <nav className="contents" aria-label="Chapters">
            {CHAPTERS.map((c) => (
              <a key={c.id} className="btn" href={`#${c.id}`}>{c.nav}</a>
            ))}
          </nav>
        </div>
        <p className="hero-hint" aria-live="polite">
          {fed === 0 ? 'Hungry koi. Tap the water to feed them.' : `Fed ${fed} ${fed === 1 ? 'time' : 'times'}. They like you.`}
        </p>
      </div>

      <main className="course">
        <Stream />
        {CHAPTERS.map((c) => (
          <Chapter key={c.id} {...c} />
        ))}
        <Skills />
        <footer className="contact" id="contact" data-pool>
          <div className="pool-water" aria-hidden="true" />
        <Pond koi={2} calm pads={false} />
        <div className="contact-inner">
          <h2>Let's talk.</h2>
          <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <div className="contact-links">
            <button type="button" className="btn btn-koi" onClick={copy}>{copied ? 'Copied' : 'Copy email'}</button>
            <a className="btn" href={Resume} {...out}>Resume</a>
            <a className="btn" href={LINKEDIN} {...out}>LinkedIn</a>
            <a className="btn" href={GITHUB} {...out}>GitHub</a>
          </div>
          <p>© {new Date().getFullYear()} Sanya Bansal.</p>
        </div>
      </footer>
      </main>
    </>
  );
}
