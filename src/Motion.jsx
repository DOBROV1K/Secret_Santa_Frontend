import { useEffect, useState } from 'react';
import { Snowflake } from './Characters';
import './motion.css';

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export function Flurries() {
  const [bursts, setBursts] = useState([]);
  useEffect(() => {
    function scatter(event) {
      if (reducedMotion.matches || event.target.closest('button, a, dialog') || !event.detail) return;
      const point = { id: event.timeStamp, left: event.clientX, top: event.clientY };
      setBursts(previous => [...previous.slice(-3), point]);
    }
    document.addEventListener('click', scatter);
    return () => document.removeEventListener('click', scatter);
  }, []);
  return <div className="flurry" aria-hidden="true">
    {bursts.map(({ id, left, top }) => <div key={id} onAnimationEnd={event => {
      if (event.target === event.currentTarget.lastChild) setBursts(items => items.filter(item => item.id !== id));
    }}>
      {Array.from({ length: 10 }, (_, i) => {
        const angle = i * Math.PI / 5;
        const radius = 42 + (i % 3) * 21;
        return <svg key={i} width={10 + i % 4 * 3} viewBox="-20 -20 40 40"
          style={{ left, top, '--x': Math.cos(angle) * radius + 'px', '--y': Math.sin(angle) * radius + 'px' }}>
          <Snowflake/>
        </svg>;
      })}
    </div>)}
  </div>;
}
