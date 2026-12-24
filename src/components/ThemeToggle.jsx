import { useEffect, useState } from 'react';

function saved() {
  try {
    return localStorage.getItem('theme') === 'day';
  } catch {
    return false;
  }
}

export default function ThemeToggle() {
  const [day, setDay] = useState(saved);

  useEffect(() => {
    document.documentElement.dataset.theme = day ? 'day' : 'night';
    try {
      localStorage.setItem('theme', day ? 'day' : 'night');
    } catch {
      /* private window: the choice just isn't remembered */
    }
  }, [day]);

  return (
    <button
      type="button"
      className="theme"
      role="switch"
      aria-checked={day}
      aria-label="Daytime pond"
      onClick={() => setDay(!day)}
    >
      <span />
    </button>
  );
}
