import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/nunito';
import { Winter, Artwork } from './Artwork';
import { Friends } from './Characters';
import { Workshop } from './Workshop';
import './home.css';
import { Flurries } from './Motion';

const actions = [
  { id: 'keys', title: 'Получить ключи', detail: 'Для участия в игре' },
  { id: 'draw', title: 'Жеребьёвка', detail: 'Для организатора' },
  { id: 'letter', title: 'Открыть письмо', detail: 'Кому дарить подарок?' },
];

function Home() {
  const [active, setActive] = useState(null);

  return <>
    <Winter/>
    <main>
      <header>
        <Friends/>
        <h1>Тайный <span>Санта</span></h1>
        <p>Пусть каждый подарок станет сюрпризом!</p>
      </header>
      <nav aria-label="Действия в игре">
        {actions.map(action => <button key={action.id} className={`card ${action.id}`}
          aria-haspopup="dialog" onClick={() => setActive(action.id)}>
          <Artwork type={action.id}/>
          <span className="card-copy">
            <strong>{action.title}</strong>
            <span>{action.detail}</span>
          </span>
          <span className="arrow">
            <svg viewBox="0 0 24 24" width="24" aria-hidden="true">
              <path d="M4 12H20M13 5L20 12L13 19" fill="none" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </button>)}
      </nav>
      <button className="help" aria-haspopup="dialog" onClick={() => setActive('help')}>
        <span aria-hidden="true">?</span> Как это работает?
      </button>
    </main>
    <Flurries/>
    <Workshop active={active} onClose={() => setActive(null)}/>
  </>;
}

createRoot(document.getElementById('root')).render(<Home/>);
