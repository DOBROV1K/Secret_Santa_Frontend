import { useEffect, useState } from 'react';

function Santa() {
  return <g strokeLinejoin="round" strokeLinecap="round">
    {/* Coat and fluffy white beard */}
    <path d="M155 220Q160 158 231 157H308Q377 158 385 220Z" fill="#ff4248" stroke="#ba293c" strokeWidth="4"/>
    <path d="M172 215Q185 181 222 187H324Q360 178 370 215" fill="#dc223d"/>
    <g className="santa-head">
      <path d="M199 108C180 112 176 135 183 146C163 163 176 188 193 190C192 208 212 219 228 214C237 230 259 231 270 226C287 234 306 226 313 213C329 220 348 205 347 190C366 186 373 158 357 146Q364 119 341 108Z" fill="white" stroke="#568194" strokeWidth="3.7"/>
      <path d="M181 164Q184 184 204 181Q198 207 231 202Q252 220 269 214Q291 221 308 202Q337 207 337 182Q357 183 361 159Q365 181 343 187Q344 214 311 210Q298 230 270 222Q242 231 231 210Q203 217 197 187Q180 183 181 164" fill="#d9eff6"/>
      <ellipse cx="270" cy="125" rx="74" ry="55" fill="#ffc28d" stroke="#ad513b" strokeWidth="3.5"/>
      <path d="M202 113Q270 99 340 112L333 95H207Z" fill="#f6976a"/>
      {[-1,1].map(side => <g key={side} transform={`translate(270 0) scale(${side} 1)`}>
        <ellipse cx="51" cy="143" rx="14" ry="10" fill="#ff8377"/>
        <path d="M48 141l-2 3m9-3-2 3" stroke="#ffbab0" strokeWidth="2.6"/>
        <g className={side === 1 ? 'eye wink' : 'eye'}>
          <ellipse cx="32" cy="131" rx="6.8" ry="9" fill="#362635"/>
          <circle cx="30" cy="128" r="2.5" fill="white"/>
        </g>
        <path className="happy-eye" d="M24 134Q32 122 40 134" stroke="#362635" strokeWidth="5" fill="none"/>
        <path d="M22 116Q30 108 41 114" fill="none" stroke="#fff" strokeWidth="8.5"/>
      </g>)}
      <g className="mouth">
        <path d="M250 166C250 197 290 197 290 166Z" fill="#602339" stroke="#602339" strokeWidth="4"/>
        <path d="M258 181Q265 169 282 181Q270 193 258 181" fill="#ff6570"/>
      </g>
      <path d="M270 151C246 134 234 164 212 151C211 174 244 187 270 166C296 187 329 174 328 151C306 164 294 134 270 151" fill="#fff" stroke="#92b2bd" strokeWidth="3"/>
      <ellipse cx="270" cy="145" rx="17.5" ry="12.5" fill="#ff8671" stroke="#ce5349" strokeWidth="3"/>
      <ellipse cx="265" cy="141" rx="6" ry="3" fill="#ffd0ad"/>
      {/* Hat */}
      <path fill="#fa3945" stroke="#ae2e3e" strokeWidth="4" d="M198 92C196 48 231 16 269 12Q318 5 355 58L320 56L339 90Z"/>
      <path fill="#d9243f" d="M255 73Q273 36 311 39Q329 41 349 56L319 53L336 83Z"/>
      <path d="M299 43Q320 48 334 80" fill="none" stroke="#ae2e3e" strokeWidth="4"/>
      <path d="M222 49Q238 28 264 25" stroke="#ff7975" strokeWidth="8" fill="none"/>
      <path d="M199 76C227 64 310 64 339 76C362 83 352 115 333 110Q271 96 205 110C182 116 176 84 199 76Z" stroke="#568194" fill="white" strokeWidth="4"/>
      <path d="M190 93Q196 102 207 100Q267 86 333 100Q344 103 350 94Q346 112 332 108Q267 94 204 108Q191 108 190 93Z" fill="#dceff6"/>
      <g transform="translate(355 58)">
        <path d="M-19-7Q-17-20-6-19Q4-27 13-17Q25-14 21-2Q27 11 15 15Q10 26-2 21Q-17 26-18 12Q-31 4-19-7Z" stroke="#568194" fill="white" strokeWidth="3.6"/>
        <path d="M-18 3Q-6 19 18 5Q17 12 12 12Q10 21-2 18Q-16 21-15 10Q-20 9-18 3" fill="#dceff6"/>
      </g>
    </g>
    <path className="sleeve" d="M354 213Q344 193 354 165Q373 158 389 175Q399 199 380 221Z" fill="#ff4248" stroke="#ba293c" strokeWidth="4"/>
    {[-1, 1].map(side => <g key={side} transform={`translate(270 0) scale(${side} 1)`}>
      <g className={side === 1 ? 'mitten' : undefined}>
        <path d="M75 199Q75 181 98 184Q119 188 117 211L115 223H72Z" fill="#fff" stroke="#568194" strokeWidth="3"/>
        <path d="M113 218C116 194 83 180 65 197Q52 187 47 200Q44 207 54 215Q54 234 75 235L98 235Q113 234 113 218Z" fill="#129875" stroke="#075b54" strokeWidth="4"/>
        <path d="M61 220Q92 231 110 214Q111 232 95 233H75Q64 232 61 220" fill="#08755c"/>
        <path d="M73 202Q81 197 91 201" fill="none" stroke="#5dd8a1" strokeWidth="5"/>
        <path d="M83 205v18m-8-13 16 9m-16 0 16-9" stroke="#e4fff2" strokeWidth="3.5"/>
      </g>
    </g>)}
  </g>;
}

export function Gingerbread() {
  return <g className="ginger" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-19 27C-59 8-34-50 5-40C47-37 52 15 20 29L39 26C63 21 63 56 41 56H25L37 79C47 102 18 114 8 94L0 80L-10 95C-24 115-49 98-38 78L-26 56L-52 46C-77 36-60 6-40 18Z" fill="#e69a4c" stroke="#994a26" strokeWidth="4"/>
    <path d="M-31 2Q-33-28-4-31" fill="none" stroke="#ffc87a" strokeWidth="5"/>
    <path d="M-36 38q-8-7 0-13m74 7q-8 9 0 18M-31 77q12-4 17 10m28-1q6-13 17-9" stroke="#fff9ed" strokeWidth="5" fill="none"/>
    <ellipse cx="-14" cy="-6" rx="3.8" ry="5" fill="#492431"/>
    <ellipse cx="14" cy="-6" rx="3.8" ry="5" fill="#492431"/>
    <path d="M-10 6Q0 21 10 6" fill="none" stroke="#fff" strokeWidth="4.5"/>
    <g fill="#ff7461"><circle cx="-24" cy="3" r="5"/><circle cx="24" cy="3" r="5"/></g>
    <path d="M0 33Q-28 12-20 45Q-18 50 0 39Q24 54 21 32Q21 20 0 33" fill="#f53b4c" stroke="#ae3338" strokeWidth="3"/>
    <circle cy="36" r="6" fill="#ff5c51" stroke="#ae3338" strokeWidth="2"/>
    <circle cy="55" r="5" fill="#fff"/>
    <circle cy="70" r="5" fill="#fff"/>
  </g>;
}

export function Tree({ decorated = false }) {
  return <g className="pine" strokeLinejoin="round" strokeLinecap="round">
    <rect x="-7" y="106" width="14" height="24" rx="4" fill="#b6633a" stroke="#854536" strokeWidth="3"/>
    {[2,1,0].map(tier => <g key={tier} transform={`translate(0 ${tier*24}) scale(${1+tier*.27} ${1+tier*.13})`}>
      <path d="M-4 3Q0-3 4 3L31 43Q37 53 24 54Q19 55 15 53Q10 60 0 56Q-10 60-15 53Q-36 59-31 44Z" fill={['#37bd81','#12a674','#088567'][tier]} stroke="#066454" strokeWidth="3"/>
      <path d="M-29 44Q-24 37-16 43Q-9 49-2 44Q5 40 10 44Q16 49 23 43Q30 38 31 48Q31 54 15 51Q9 58 0 54Q-10 58-15 51Q-35 57-29 44Z" fill="#ebfbff"/>
    </g>)}
    {decorated && <>
      {[[0,24,'#ff4246'],[-16,62,'#ffca28'],[19,62,'#ff434b'],[1,85,'#ff4747'],[-30,94,'#76d7f0'],[31,94,'#ffce21']].map(([x,y,color]) =>
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="6.2" fill={color} stroke="#126051" strokeWidth="1.7"/><circle r="1.9" cx="-1.5" cy="-2" fill="#fff"/>
        </g>)}
      <path className="tree-star" d="M0-15L5-6L16-4L8 4L10 15L0 10L-10 15L-8 4L-16-4L-5-6Z" fill="#ffcf32" stroke="#ed9414" strokeWidth="3.5"/>
    </>}
  </g>;
}

export function Spark({ x, y, size = 1, color = '#ffbf24' }) {
  return <path transform={`translate(${x} ${y}) scale(${size})`} d="M0-14Q2-2 11 0Q2 2 0 14Q-2 2-11 0Q-2-2 0-14" strokeLinecap="round" fill={color} stroke={color} strokeWidth="3" strokeLinejoin="round"/>;
}

export function Snowflake() {
  return <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none">
    {[0,60,120,180,240,300].map(angle => <path key={angle} transform={`rotate(${angle})`} d="M0 0V-16M-4-13L0-9L4-13"/>)}
  </g>;
}

export function Friends() {
  const [laugh, setLaugh] = useState(0);
  useEffect(() => {
    if (!laugh) return;
    const timer = setTimeout(() => setLaugh(0), 1450);
    return () => clearTimeout(timer);
  }, [laugh]);

  return <button type="button" className={laugh ? 'santa laughing' : 'santa'}
    aria-label="Рассмешить Санту" onClick={() => setLaugh(value => value + 1)}>
    <svg className="friends" viewBox="0 0 540 248" aria-hidden="true">
      <g color="#94d6ef">
        <g transform="translate(143 63) rotate(-13) scale(1.05)"><Snowflake/></g>
        <g transform="translate(503 127) rotate(9) scale(.8)"><Snowflake/></g>
      </g>
      <Spark x={68} y={109} size={.88}/><Spark x={388} y={99} size={.74}/>
      <Spark x={180} y={37} size={.44}/><Spark x={478} y={65} size={.46}/>
      <circle cx="92" cy="67" r="4" fill="#ff8f85"/><circle cx="410" cy="43" r="5" fill="#9addeb"/>
      <circle cx="47" cy="179" r="6" fill="#a4e1f3"/><circle cx="159" cy="100" r="4" fill="#ffcd38"/>
      <ellipse cx="270" cy="225" rx="222" ry="14" fill="#e4f6fd"/>
      <g transform="translate(424 86) rotate(5) scale(1.06)"><Tree decorated/></g>
      <path d="M56 228Q77 212 96 221Q130 204 157 218Q184 199 210 218H374Q400 203 424 215Q447 206 467 224Q483 217 497 228Z" fill="#f4fbff"/>
      <g transform="translate(120 135) rotate(-15) scale(.88)"><Gingerbread/></g>
      <Santa/>
      {laugh > 0 && <g key={laugh} className="ho-ho">
        <path d="M38 23H150Q175 23 175 46Q175 60 163 66L174 82L144 70H38Q15 70 15 46T38 23" stroke="#ffb5ad" strokeWidth="3" fill="white"/>
        <text x="95" y="55" fontWeight="1000" fontSize="25" textAnchor="middle" fill="#cf2940">Хо-хо-хо!</text>
      </g>}
    </svg>
  </button>;
}
