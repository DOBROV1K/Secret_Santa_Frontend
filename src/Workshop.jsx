import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { request } from './api';
import { Artwork } from './Artwork';
import { DrawScene, KeyScene, Unseal, useCelebration } from './Scenes';
import { reducedMotion } from './Motion';
import './workshop.css';

function useRequest() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function run(path, data, onSuccess) {
    setPending(true);
    setError('');
    try {
      onSuccess(await request(path, data));
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(false);
    }
  }

  return { pending, error, setError, run };
}

function Sheet({ open, onClose, type, title, scene, children }) {
  const dialog = useRef(null);
  const heading = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    if (open) {
      node.showModal();
      heading.current.focus({ preventScroll: true });
      node.scrollTop = 0;
    } else {
      node.close();
    }
  }, [open, title]);

  return <dialog className={type} ref={dialog} aria-labelledby={type + '-title'}
    onCancel={onClose} onClick={event => {
      if (event.target === dialog.current) onClose();
    }}>
    <section>
      <button className="close" type="button" aria-label="Закрыть" onClick={onClose}>
        <svg width="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </button>
      {type !== 'guide' && !scene && <Artwork type={type}/>}
      <h2 className={scene ? "scene-title" : undefined} id={type + '-title'} tabIndex="-1" ref={heading}>{title}</h2>
      {children}
    </section>
  </dialog>;
}

function Output({ label, value, secret = false }) {
  const [status, setStatus] = useState('');
  const field = useRef(null);

  useEffect(() => {
    if (!status) return;
    const timeout = setTimeout(() => setStatus(''), 3500);
    return () => clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('done');
    } catch {
      setStatus('manual');
      field.current.focus();
      field.current.select();
    }
  }

  return <div className="output">
    <strong>{label}</strong>
    <div>
      <input ref={field} type={secret && status !== 'manual' ? 'password' : 'text'}
        readOnly autoComplete="off" spellCheck="false" aria-label={label}
        onFocus={event => event.target.select()} value={value}/>
      <button type="button" onClick={copy} aria-live="polite">
        {status === 'done' ? 'Скопировано ✓' : 'Копировать'}
      </button>
    </div>
    {status === 'manual' && <small role="status">Выделите весь текст и скопируйте вручную.</small>}
  </div>;
}

function Confirm({ children, confirmText, onConfirm }) {
  const [asking, setAsking] = useState(false);
  if (!asking) return <button className="secondary" onClick={() => setAsking(true)}>{confirmText}</button>;
  return <div className="confirm">
    <p>{children}</p>
    <button className="primary" onClick={() => { setAsking(false); onConfirm(); }}>{confirmText}</button>
    <button className="secondary" onClick={() => setAsking(false)}>Отмена</button>
  </div>;
}

function Keys({ open, onClose, keys, setKeys }) {
  const { pending, error, run } = useRequest();
  const scene = useCelebration(open, 2050);
  function generate() {
    run('keys', undefined, result => {
      setKeys(result);
      scene.play();
    });
  }

  useEffect(() => {
    if (open && !keys && !pending) generate();
  }, [open]);

  if (scene.playing) return <Sheet type="keys" title="Ваша пара ключей" scene open={open} onClose={onClose}>
    <KeyScene/>
    <button className="skip" onClick={scene.skip}>Пропустить</button>
  </Sheet>;

  return <Sheet type="keys" title={keys ? 'Ваши ключи' : 'Получить ключи'} open={open} onClose={onClose}>
    {pending && <p role="status">Создаём ключи…</p>}
    {error && <p className="error" role="alert">{error}</p>}
    {error && !keys && <button className="primary" onClick={generate}>Попробовать снова</button>}
    {keys && !pending && <>
      <p>Отправьте организатору публичный ключ вместе со своим именем.</p>
      <Output key={keys.public_key} label="Публичный ключ" value={keys.public_key}/>
      <p>Секретный ключ сохраните у себя. Он понадобится, чтобы открыть письмо. После обновления страницы ключи исчезнут.</p>
      <Output key={keys.secret_key} label="Секретный ключ" value={keys.secret_key} secret/>
      <a className="primary" download="santa-secret-key.txt"
        href={'data:text/plain;charset=utf-8,' + encodeURIComponent(keys.secret_key)}>Скачать секретный ключ</a>
      {open && <Confirm confirmText="Создать новые ключи" onConfirm={generate}>
        Старые ключи исчезнут с этой страницы. Сохраните их, если уже отправили публичный ключ.
      </Confirm>}
    </>}
  </Sheet>;
}

function blankParticipant(id) {
  return { id, username: '', public_key: '' };
}

function Draw({ open, onClose }) {
  const [rows, setRows] = useState(() => [blankParticipant(1), blankParticipant(2)]);
  const nextId = useRef(3);
  const [letters, setLetters] = useState(null);
  const scene = useCelebration(open, 4050);
  const { pending, error, setError, run } = useRequest();

  function edit(row, field, value) {
    setError('');
    setRows(rows.map(item => item === row ? { ...row, [field]: value } : item));
  }

  function add() {
    const id = nextId.current++;
    flushSync(() => setRows([...rows, blankParticipant(id)]));
    document.getElementById('participant-' + id)?.focus();
  }

  function draw(event) {
    event.preventDefault();
    const participants = rows.map(row => ({
      username: row.username.trim(),
      public_key: row.public_key.trim(),
    }));
    if (participants.some(person => !person.username || !person.public_key)) {
      return setError('Укажите имя и публичный ключ каждого участника.');
    }
    if (new Set(participants.map(person => person.username.toLowerCase())).size !== participants.length) {
      return setError('Имена совпадают. Добавьте фамилию или ник, чтобы не перепутать письма.');
    }
    if (new Set(participants.map(person => person.public_key)).size !== participants.length) {
      return setError('Ключи повторяются. Каждому участнику нужен свой публичный ключ.');
    }
    run('assignments', { participants }, result => {
      setLetters(result);
      scene.play();
      if (!reducedMotion.matches && !document.hidden) navigator.vibrate?.(35);
    });
  }

  if (scene.playing) return <Sheet type="draw" title="Санта раздаёт письма" scene open={open} onClose={onClose}>
    <DrawScene letters={letters}/>
    <button className="skip" onClick={scene.skip}>Пропустить</button>
  </Sheet>;

  return <Sheet type="draw" title={letters ? 'Письма готовы!' : 'Жеребьёвка'} open={open} onClose={onClose}>
    {letters ? <>
      <p>Скопируйте и отправьте каждому участнику его письмо. После обновления страницы письма исчезнут.</p>
      {letters.map(letter => <Output key={letter.giver} label={letter.giver} value={letter.ciphertext}/>)}
      {open && <Confirm confirmText="Новая жеребьёвка" onConfirm={() => setLetters(null)}>
        Текущие письма исчезнут с этой страницы. Список участников сохранится.
      </Confirm>}
    </> : <>
      <p>Добавьте хотя бы двух участников. Впишите и себя, если тоже дарите подарок.</p>
      <form onSubmit={draw}>
        <fieldset disabled={pending}>
          {rows.map((row, index) => <div className="participant" key={row.id}>
            <strong>Участник {index + 1}</strong>
            {rows.length > 2 && <button type="button" className="remove"
              aria-label={`Удалить участника ${index + 1}`}
              onClick={() => { setRows(rows.filter(item => item !== row)); setError(''); }}>Удалить</button>}
            <input id={'participant-' + row.id} placeholder="Имя" aria-label={`Имя участника ${index + 1}`}
              value={row.username} required onChange={event => edit(row, 'username', event.target.value)}/>
            <input placeholder="Публичный ключ" aria-label={`Публичный ключ участника ${index + 1}`}
              value={row.public_key} autoComplete="off" autoCapitalize="none" spellCheck="false"
              required onChange={event => edit(row, 'public_key', event.target.value)}/>
          </div>)}
          <button type="button" className="secondary" onClick={add}>+ Добавить участника</button>
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" className="primary">{pending ? 'Готовим письма…' : 'Провести жеребьёвку'}</button>
        </fieldset>
      </form>
    </>}
  </Sheet>;
}

function Letter({ open, onClose, myKey }) {
  const [message, setMessage] = useState('');
  const [secret, setSecret] = useState('');
  const [recipient, setRecipient] = useState('');
  const { pending, error, setError, run } = useRequest();
  const fileInput = useRef(null);

  async function loadKey(event) {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = '';
    setSecret('');
    try {
      const key = file.size < 16384 ? (await file.text()).trim() : '';
      if (!/^AGE-SECRET-KEY-PQ-1[A-Z0-9]+$/.test(key)) {
        return setError('Выберите текстовый файл с секретным ключом игры.');
      }
      setError('');
      setSecret(key);
    } catch {
      setError('Не удалось прочитать файл. Вставьте ключ вручную.');
    }
  }

  function decrypt(event) {
    event.preventDefault();
    const ciphertext = message.trim();
    const secret_key = secret.trim();
    if (!ciphertext || !secret_key) return setError('Заполните оба поля.');
    run('assignments/decrypt', { ciphertext, secret_key }, result => {
      setRecipient(result.recipient);
      setMessage('');
      setSecret('');
    });
  }

  return <Sheet type="letter" scene={!!recipient} title={recipient ? 'Вы дарите подарок' : 'Открыть письмо'} open={open}
    onClose={() => { setRecipient(''); onClose(); }}>
    {recipient ? <>
      <Unseal recipient={recipient}/>
      <p>Пусть ваше имя останется в тайне до вручения подарка!</p>
      <button onClick={() => { setRecipient(''); onClose(); }} className="primary">Скрыть и закрыть</button>
    </> : <form onSubmit={decrypt}>
      <fieldset disabled={pending}>
        <label>Письмо от организатора
          <textarea value={message} placeholder="Вставьте зашифрованное письмо" rows="3" required
            spellCheck="false" autoCapitalize="none" onChange={event => { setMessage(event.target.value); setError(''); }}/>
        </label>
        <label>Секретный ключ
          <input type="password" value={secret} autoComplete="off" placeholder="Вставьте свой ключ" required
            onChange={event => { setSecret(event.target.value); setError(''); }}/>
        </label>
        <input ref={fileInput} type="file" accept=".txt,text/plain" hidden onChange={loadKey}/>
        <div className="key-actions">
          {myKey && secret !== myKey && <button type="button" className="secondary"
            onClick={() => { setSecret(myKey); setError(''); }}>Подставить мой ключ</button>}
          <button type="button" className="secondary" onClick={() => fileInput.current.click()}>Ключ из файла</button>
        </div>
        <p className="note">Для расшифровки ключ отправится на сервер игры.</p>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="primary">{pending ? 'Открываем…' : 'Узнать, кому дарить'}</button>
      </fieldset>
    </form>}
  </Sheet>;
}

export function Workshop({ active, onClose }) {
  const [keys, setKeys] = useState(null);
  return <>
    <Keys open={active === 'keys'} keys={keys} setKeys={setKeys} onClose={onClose}/>
    <Draw open={active === 'draw'} onClose={onClose}/>
    {active === 'letter' && <Letter open myKey={keys?.secret_key} onClose={onClose}/>}
    <Sheet type="guide" title="Как это работает?" open={active === 'help'} onClose={onClose}>
      <div className="keys"><Artwork type="keys"/><p><strong>1. Получите ключи</strong>Каждый участник отправляет организатору своё имя и публичный ключ. Секретный ключ нужно сохранить у себя.</p></div>
      <div className="draw"><Artwork type="draw"/><p><strong>2. Проведите жеребьёвку</strong>Организатор собирает имена и ключи, запускает жеребьёвку и отправляет каждому его зашифрованное письмо.</p></div>
      <div className="letter"><Artwork type="letter"/><p><strong>3. Откройте письмо</strong>Вставьте письмо и свой секретный ключ, чтобы узнать, кому вы дарите подарок.</p></div>
      <button className="primary" onClick={onClose}>Всё понятно</button>
    </Sheet>
  </>;
}
