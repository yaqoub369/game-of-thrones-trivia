'use client';
import { useState } from 'react';

export default function WelcomeScreen({ onNext }) {
  const [name, setName] = useState('');
  const [shake, setShake] = useState(false);

  function handleNext() {
    if (!name.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    onNext(name.trim());
  }

  return (
    <div className="screen">
      <h1>Game of Thrones</h1>
      <p className="subtitle">~ A Trial of Knowledge, Worth &amp; Valor ~</p>
      <div className="divider">⚔ ✦ ⚔</div>
      <label htmlFor="player-name">Speak Your Name, Claimant</label>
      <input
        id="player-name"
        type="text"
        placeholder="e.g. Jon Snow…"
        maxLength={40}
        autoComplete="off"
        value={name}
        style={shake ? { animation: 'shake 0.4s ease' } : {}}
        onChange={e => setName(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleNext()}
      />
      <button className="btn" onClick={handleNext}>
        Proceed to House Selection →
      </button>
    </div>
  );
}
