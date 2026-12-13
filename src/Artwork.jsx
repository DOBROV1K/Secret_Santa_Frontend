import { Spark, Tree, Gingerbread, Snowflake } from './Characters';

export function Key() {
  return <g transform="rotate(39 70 60)">
    <path d="M61 49V105L70 113L77 107V101H91V88H78V81H88V70H77V49Z" fill="#ffbd21" stroke="#ad5b17" strokeWidth="4"/>
    <path d="M66 61V102" stroke="#ffed84" strokeWidth="4"/>
    <path d="M74 63V99M76 78H85M77 98H88" stroke="#ef881a" strokeWidth="3" fill="none"/>
    <path fillRule="evenodd" d="M69 6a27 27 0 1 0 .1 0Zm0 15a12 12 0 1 0 .1 0Z" fill="#ffcb32" stroke="#ad5b17" strokeWidth="4"/>
    <path d="M49 32Q50 15 67 12" fill="none" stroke="#fff4a8" strokeWidth="5"/>
    <path d="M62 50Q81 56 89 36" stroke="#f59119" strokeWidth="5" fill="none"/>
    <g transform="translate(69 59) rotate(-23)">
      <path d="M0 1Q-15 16-29 17L-23 23L-24 32Q-3 24 0 1Q8 23 25 27L23 19L30 15Q16 13 0 1Z" stroke="#ad2739" strokeWidth="3" fill="#e72d46"/>
      <path d="M0 0C-28-32-37 13-22 12Q-10 12 0 5Q17 15 24 9C33-1 21-27 0 0Z" stroke="#ad2739" strokeWidth="3.5" fill="#ff474d"/>
      <path d="M-21-5Q-18-9-13-6M13-7L17-8" stroke="#ff9288" strokeWidth="3"/>
      <rect x="-7" y="-5" width="14" height="14" rx="5" fill="#ff5754" stroke="#ad2739" strokeWidth="3"/>
    </g>
  </g>;
}

function Gift() {
  return <g transform="rotate(-8 70 59)">
    <path d="M68 39Q27 40 33 17C39-4 64 10 70 31Q87-6 105 13Q120 36 68 39Z" fill="#ffcc25" stroke="#ad5519" strokeWidth="4"/>
    <path d="M66 34Q48 12 44 24Q42 31 66 34M75 34Q91 13 96 23Q100 30 75 34" fill="#ed871c" stroke="#d67a1d" strokeWidth="2"/>
    <rect x="61" y="24" width="18" height="18" rx="7" fill="#ffdb39" stroke="#ad5519" strokeWidth="3"/>
    <rect x="29" y="48" width="82" height="58" rx="6" fill="#ff484e" stroke="#a6253a" strokeWidth="4"/>
    <path d="M31 57H109V69L31 66ZM31 93Q31 98 39 98H100Q109 98 109 88V100Q109 104 104 104H36Q31 104 31 100Z" fill="#db2944"/>
    <path d="M47 75v8m-4-4h8m41 6v8m-4-4h8" stroke="#ff9a88" strokeWidth="3"/>
    <path d="M60 59H80V106H60Z" fill="#ffcc29" stroke="#b3511c" strokeWidth="3.5"/>
    <path d="M66 69V100" stroke="#ffef80" strokeWidth="4"/>
    <rect x="23" y="37" width="94" height="24" rx="5" fill="#ff5756" stroke="#a6253a" strokeWidth="4"/>
    <path d="M31 44H49" stroke="#ff9f87" strokeWidth="5"/>
    <path d="M58 37H82V61H58Z" fill="#ffd335" stroke="#b3511c" strokeWidth="3.5"/>
    <path d="M65 43V55" stroke="#fff196" strokeWidth="4"/>
  </g>;
}

function Letter() {
  return <g transform="rotate(8 70 65)">
    <path d="M20 48L63 14Q70 9 77 14L120 48V96H20Z" fill="#ffc16e" stroke="#a85a37" strokeWidth="4"/>
    <rect x="33" y="25" width="74" height="65" rx="5" fill="#fffcf1" stroke="#b36b46" strokeWidth="3.5"/>
    <path d="M46 39H94M46 50H81" stroke="#d9b187" strokeWidth="4"/>
    <path d="M20 48L70 79L120 48V98Q120 106 112 106H28Q20 106 20 98Z" fill="#ffdf97" stroke="#a85a37" strokeWidth="4"/>
    <path d="M23 102L61 71Q70 64 79 71L117 102" fill="#ffebba" stroke="#b76e39" strokeWidth="3.5"/>
    <path d="M34 100L58 80" stroke="#fff9db" strokeWidth="5"/>
    <path d="M70 67C58 50 31 72 70 92C109 72 82 50 70 67Z" fill="#ff4455" stroke="#b72740" strokeWidth="3.5"/>
    <path d="M59 72Q59 68 63 68" stroke="#ffb5a6" strokeWidth="4" fill="none"/>
  </g>;
}

export function Artwork({ type }) {
  const Drawing = { keys: Key, draw: Gift, letter: Letter }[type];
  return <svg viewBox="0 0 140 120" className="art" aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="70" cy="111" rx="39" ry="5" fill="var(--shadow)"/>
    <Spark x={18} y={31} size={.52}/><Spark x={125} y={73} size={.52}/>
    <Spark x={112} y={14} size={.28} color="var(--accent)"/>
    <circle cx="13" cy="65" r="3" fill="var(--accent)"/>
    <circle cx="128" cy="42" r="3.5" fill="#ffb22b"/>
    <Drawing/>
  </svg>;
}

const bulbs = ['#ff474e','#ffbe1c','#1dc48c','#58b8ff'];

function Garland() {
  return <div className="garland">
    {Array.from({ length: 10 }, (_, n) =>
      <svg key={n} viewBox="0 0 440 97">
        <path d="M0 0Q220 104 440 0" fill="none" stroke="#1b524c" strokeWidth="4"/>
        {Array.from({ length: 8 }, (_, i) => {
          const t = (i + .5) / 8;
          const tilt = Math.atan((104 - t*208) / 220) * 57.3 + (i % 2 ? 10 : -10);
          return <g key={i} style={{ color: bulbs[(n + i) % bulbs.length], '--wave': ((n * 8 + i) % 16 - 16) * .19 + 's' }} transform={`translate(${440*t} ${208*t*(1-t)}) rotate(${tilt})`}>
            <circle className="glow" cy="20" r="15" fill="currentColor"/>
            <path className="bulb" d="M-5 9C-11 17-7 32 0 32S11 17 5 9Z" fill="currentColor"/>
            <path d="M-3.5 15Q-5 19-3 23" stroke="white" opacity=".8" strokeLinecap="round" strokeWidth="2.8" fill="none"/>
            <rect x="-6" y="-1" width="12" height="12" rx="3" fill="#1b524c"/>
          </g>;
        })}
      </svg>)}
  </div>;
}

function Forest() {
  return <div className="landscape">
    <svg viewBox="0 0 320 210" className="left-bank">
      <g transform="translate(51 127) rotate(19) scale(.59)"><Gingerbread/></g>
      <g transform="translate(18 92) scale(.65)"><Tree/></g>
      <g transform="translate(87 25) rotate(-7) scale(1.25)"><Tree decorated/></g>
      <g transform="translate(163 105) rotate(6) scale(.64)"><Tree/></g>
      <path d="M0 156Q47 141 88 164Q144 149 199 178L320 210H0" fill="#eaf8ff"/>
    </svg>
    <svg viewBox="0 0 320 210" className="right-bank">
      <g transform="translate(133 141) rotate(-15) scale(.71)"><Gingerbread/></g>
      <g transform="translate(175 69) rotate(-4) scale(.85)"><Tree/></g>
      <g transform="translate(253 26) rotate(5) scale(1.26)"><Tree decorated/></g>
      <g transform="translate(320 99) scale(.73)"><Tree/></g>
      <path d="M0 210Q43 200 116 171Q170 153 197 167Q251 149 320 163V210" fill="#eaf8ff"/>
    </svg>
  </div>;
}

const flakes = [[6,30,34],[15,49,21],[25,24,24],[88,26,36],[95,54,23],[80,42,19],[27,86,24],[74,90,31],[10,70,26],[91,74,20]];

export function Winter() {
  return <div className="winter" aria-hidden="true">
    <Garland/>
    {flakes.map(([left,top,size], i) => <svg className="crystal" key={i} viewBox="-20 -20 40 40" width={size}
      style={{ left: left+'%', top: top+'%', transform: `rotate(${i*37}deg)` }}><Snowflake/></svg>)}
    <Forest/>
    <div className="snow">
      {Array.from({length: 55}, (_, i) => <i key={i} style={{
        left: (i * 61.8 % 100) + '%', width: (3 + i % 6) + 'px',
        opacity: .23 + (i % 6) * .065, '--drift': (i % 2 ? -1 : 1) * (12 + i % 23) + 'px',
        animationDuration: (23 - 2.5 * (i % 6) + i % 5) + 's',
        animationDelay: -(i * 13.3 % 29) + 's',
      }}/>)}
    </div>
  </div>;
}
