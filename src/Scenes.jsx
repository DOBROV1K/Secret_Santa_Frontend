import { useEffect, useRef, useState } from 'react';
import { Key } from './Artwork';
import { Spark, Snowflake } from './Characters';
import { reducedMotion } from './Motion';
import './scenes.css';

// Save API results immediately. Skipping or closing a scene must never repeat a draw.
export function useCelebration(open, duration) {
  const [playing, setPlaying] = useState(false);
  const visible = useRef(open);
  useEffect(() => {
    visible.current = open;
    if (!open) setPlaying(false);
  }, [open]);
  useEffect(() => {
    if (!playing) return;
    const finish = () => setPlaying(false);
    const timer = setTimeout(finish, duration);
    reducedMotion.addEventListener('change', finish);
    return () => {
      clearTimeout(timer);
      reducedMotion.removeEventListener('change', finish);
    };
  }, [playing, duration]);

  return {
    playing,
    play() {
      if (visible.current && !reducedMotion.matches) setPlaying(true);
    },
    skip() { setPlaying(false); },
  };
}

function Glitter({ count = 12 }) {
  return <div className="glitter" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => {
      const angle = 2 * Math.PI * i / count;
      return <svg key={i} viewBox="-18 -18 36 36" width={13 + i % 4 * 4}
        style={{ left: 50 + 49 * Math.cos(angle) + '%', top: 50 + 45 * Math.sin(angle) + '%',
          '--wait': (i * 3 % 7) * .09 + 's' }}>
        <Spark x={0} y={0} color={i % 3 ? '#ffb60c' : '#ffda49'}/>
      </svg>;
    })}
  </div>;
}

export function KeyScene() {
  return <div className="key-scene" aria-hidden="true">
    {['Публичный', 'Секретный'].map((label, index) =>
      <div key={label} className="gold-key" style={{ '--side': index ? 1 : -1 }}>
        <svg viewBox="0 0 140 120" strokeLinejoin="round" strokeLinecap="round"><Key/></svg>
        <span>{label}</span>
      </div>)}
    <Glitter/>
  </div>;
}

function Heart() {
  return <svg className="heart" viewBox="0 0 52 46" aria-hidden="true">
    <path d="M26 10C10-11-18 17 26 43C70 17 42-11 26 10Z" fill="#ff4859" stroke="#b42540" strokeWidth="3.5"/>
    <path d="M10 17Q10 10 17 10" fill="none" stroke="#ffa4a2" strokeWidth="4" strokeLinecap="round"/>
  </svg>;
}

function Pocket() {
  return <svg className="pocket" viewBox="0 0 240 138" aria-hidden="true" stroke="#ad6331" strokeLinejoin="round" strokeWidth="4">
    <path fill="#ffe29a" d="M2 3L120 84L238 3V122Q238 136 224 136H16Q2 136 2 122Z"/>
    <path fill="#ffedba" d="M6 132L105 65Q120 55 135 65L234 132Q231 136 224 136H16Q9 136 6 132Z"/>
    <path d="M32 126L83 91" stroke="#fff9db" strokeWidth="6" strokeLinecap="round"/>
  </svg>;
}

function Sack() {
  return <svg className="sack" aria-hidden="true" viewBox="0 0 196 186" strokeLinejoin="round" strokeLinecap="round">
    <g stroke="#96293c" strokeWidth="4">
      <path d="M65 48L35 17Q82-7 160 15L129 48C165 60 196 118 181 149Q167 180 110 175Q53 188 18 153Q-9 111 65 48Z" fill="#f33c48"/>
      <path d="M35 17Q74 33 160 15Q113 1 77 5Q49 6 35 17" fill="#8e2441"/>
      <path d="M58 62Q61 52 81 47M117 49Q133 59 135 71M99 48L97 63" fill="none"/>
      <path d="M55 39Q97 34 139 40Q147 46 139 52Q92 48 55 52Q46 45 55 39" fill="#ffd04a"/>
      <path d="M131 48Q158 55 153 85M131 46Q168 37 174 61" fill="none" strokeWidth="9"/>
      <path d="M131 48Q158 55 153 85M131 46Q168 37 174 61" fill="none" stroke="#ffcb29" strokeWidth="5"/>
      <circle cx="153" cy="86" r="8" fill="#ffc32c"/><circle cx="175" cy="62" r="8" fill="#ffc32c"/>
    </g>
    <path d="M18 127Q70 187 179 122Q188 175 111 172Q32 180 18 127" fill="#ce2442"/>
    <path d="M30 109Q34 89 47 79" fill="none" stroke="#ff8c77" strokeWidth="10"/>
    <g transform="translate(97 113) scale(1.7)" color="#fff4dd"><Snowflake/></g>
    <Spark x="61" y="126" size={.4} color="#ffdb58"/><Spark x="135" y="100" size={.52} color="#ffdb58"/>
  </svg>;
}

export function DrawScene({ letters }) {
  const lanes = Math.min(letters.length, 5);
  const groups = Math.ceil(letters.length / lanes);
  return <div className="draw-scene" aria-hidden="true">
    <div className="bag-shadow"/>
    <Sack/>
    {letters.map(({giver}, i) => {
      const lane = i % lanes;
      const side = lane * 2 / (lanes - 1) - 1;
      const row = Math.floor(i / lanes);
      const high = lanes >= 4 ? lane % 2 === 0 : lanes === 3 && lane === 1;
      const slot = 1.48 / groups;
      return <span className="slip" key={giver} style={{
        '--offset': side * 32 + 'cqw', '--rise': high ? '-33cqw' : '-17cqw',
        '--angle': side * 10 + 'deg', '--delay': (row + lane * .035) * slot + 's',
        '--flight': slot * .87 + 's',
      }}>{giver}</span>;
    })}
    {Array.from({ length: lanes }, (_, i) => {
      const side = i * 2 / (lanes - 1) - 1;
      return <div className="flying-mail" key={i} style={{
        '--offset': side * 34 + 'cqw', '--rise': (-32 + side * side * 17) + 'cqw',
        '--angle': side * 24 + 'deg', '--delay': i * .075 + 's',
      }}><Pocket/><Heart/></div>;
    })}
    {Array.from({length: 38}, (_, i) => <i className="confetti" key={i} style={{
      '--offset': (i * 47 % 101 - 50) + 'cqw', '--rise': -(21 + i * 13 % 19) + 'cqw',
      '--delay': (i % 7) * .04 + 's', background: ['#ff4a59','#ffbf17','#10ac7e','#56b7ff'][i % 4],
    }}/>)}
  </div>;
}

export function Unseal({ recipient }) {
  return <div className="unseal">
    <div className="envelope">
      <div className="envelope-back"/>
      <svg className="flap" viewBox="0 0 240 100" aria-hidden="true">
        <path d="M2 2H238L132 82Q120 91 108 82Z" fill="#ffce72" stroke="#ad6331" strokeWidth="4" strokeLinejoin="round"/>
      </svg>
      <div className="postcard">
        <div className="postcard-stamp" aria-hidden="true">
          <svg viewBox="-20 -20 40 40"><Snowflake/></svg>
        </div>
        <div className={recipient.length > 14 ? 'recipient long-name' : 'recipient'} role="status">{recipient}</div>
        <Glitter/>
      </div>
      <Pocket/>
      <svg className="holly" viewBox="0 0 96 48" aria-hidden="true">
        {[-1, 1].map(side => <g key={side} transform={`translate(48 0) scale(${side} 1)`}>
          <path d="M0 32Q8 25 7 11Q16 15 21 5Q33 12 45 4Q38 15 42 21Q30 24 31 34Q18 32 12 40Z"
            stroke="#09674f" strokeWidth="2.5" strokeLinejoin="round" fill="#16ad77"/>
          <path d="M5 32L32 16" stroke="#09674f" strokeWidth="2.5" strokeLinecap="round"/>
        </g>)}
        {[[-8,29],[8,29],[0,38]].map(([x,y]) => <g key={x} transform={`translate(${48+x} ${y})`}>
          <circle r="8" fill="#ff4356" stroke="#b62942" strokeWidth="2.3"/>
          <circle r="2.4" cx="-2" cy="-2" fill="#ffbbb3"/>
        </g>)}
      </svg>
      <div className="seal"><Heart/></div>
      <div className="seal-flash"><Glitter count={8}/></div>
    </div>
  </div>;
}
