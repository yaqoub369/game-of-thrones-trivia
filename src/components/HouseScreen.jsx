'use client';
import { useState, useEffect } from 'react';
import { HOUSES } from '../data/houses';
import { triggerSparkle } from './SparkleCanvas';

function showToast(text) {
  const old = document.querySelector('.northToast');
  if (old) old.remove();
  const el = document.createElement('div');
  el.className = 'northToast';
  el.textContent = text;
  document.body.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

export default function HouseScreen({ onStart }) {
  const [selected, setSelected] = useState(null);

  function pickHouse(house, btn) {
    setSelected(house);
    const rect = btn.getBoundingClientRect();
    triggerSparkle(rect, 30, ['#c9a84c', '#f0c040', '#fff8e8', '#8b5e1a']);
    showToast(house.cry);
  }

  return (
    <div className="screen">
      <h1>Choose Your House</h1>
      <p className="subtitle">~ Your loyalty shall be remembered ~</p>

      <div className="houseGrid">
        {HOUSES.map(h => (
          <button
            key={h.id}
            className={`houseBtn${selected?.id === h.id ? ' selected' : ''}`}
            onClick={e => pickHouse(h, e.currentTarget)}
          >
            <span className="sigil">{h.sigil}</span>
            <span className="houseName">{h.name}</span>
            <span className="houseWords">{h.words}</span>
          </button>
        ))}
      </div>

      <button
        className="btn"
        disabled={!selected}
        onClick={() => selected && onStart(selected)}
      >
        Begin the Trial →
      </button>
    </div>
  );
}
