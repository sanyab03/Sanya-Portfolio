import { useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import shot from '../assets/foodfolio.png';

const INGREDIENTS = ['Chicken', 'Salmon', 'Eggs', 'Potatoes', 'Rice', 'Tomatoes'];

export default function Cook() {
  const [picked, setPicked] = useState('');
  const [state, setState] = useState({ status: 'idle' });
  const request = useRef(0);

  const cook = async (item) => {
    const id = ++request.current;
    setPicked(item);
    setState({ status: 'loading' });
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${item.toLowerCase()}`);
      if (!res.ok) throw new Error(res.status);
      const { meals } = await res.json();
      if (id !== request.current) return;
      setState(meals ? { status: 'done', meals: meals.slice(0, 3) } : { status: 'none' });
    } catch {
      if (id === request.current) setState({ status: 'error' });
    }
  };

  return (
    <>
      <div className="toy-bar">
        {INGREDIENTS.map((item) => (
          <button type="button" key={item} className="chip" aria-pressed={picked === item} onClick={() => cook(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="meals" aria-live="polite">
        {state.status === 'loading' && <p className="toy-note">Looking for recipes…</p>}
        {state.status === 'none' && <p className="toy-note">No recipes for that one. Try another.</p>}
        {state.status === 'error' && <p className="toy-note">The recipe service didn't answer. Pick it again to retry.</p>}
        {state.status === 'done' &&
          state.meals.map((m, i) => (
            <Motion.figure key={m.idMeal} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
              <img src={m.strMealThumb} alt="" />
              <figcaption>{m.strMeal}</figcaption>
            </Motion.figure>
          ))}
      </div>
      <a className="shot" href="https://foodfolioo.vercel.app/" target="_blank" rel="noopener noreferrer">
        <img src={shot} alt="FoodFolio home page" loading="lazy" />
        <span>Open FoodFolio</span>
      </a>
      <a className="quiet-link" href="https://github.com/sanyab03/FoodFolio" target="_blank" rel="noopener noreferrer">
        Read the code
      </a>
    </>
  );
}
