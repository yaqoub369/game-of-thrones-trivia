'use client';
import { useState } from 'react';
import { triggerSparkle, triggerSigilBurst } from './SparkleCanvas';

export default function QuizScreen({ questions, house, currentQ, onAnswer }) {
  const [revealed, setRevealed] = useState(null); // index of chosen answer
  const total = questions.length;
  const q = questions[currentQ];

  function handleClick(i, btn) {
    if (revealed !== null) return;
    setRevealed(i);
    const rect = btn.getBoundingClientRect();
    const correct = i === q.a;

    if (correct) {
      triggerSparkle(rect, 60, ['#f0c040', '#c9a84c', '#ffffff', '#ff9900', '#ffe680', '#ffd700']);
      triggerSigilBurst(rect, house.sigil);
    } else {
      triggerSparkle(rect, 25, ['#c0392b', '#e74c3c', '#ff6b6b']);
    }

    setTimeout(() => {
      setRevealed(null);
      onAnswer(i, q.a, q);
    }, 1400);
  }

  function btnClass(i) {
    if (revealed === null) return 'optionBtn';
    if (i === q.a)         return 'optionBtn correct';
    if (i === revealed)    return 'optionBtn wrong';
    return 'optionBtn';
  }

  return (
    <div className="screen">
      <div className="questionMeta">
        <span>{house.sigil} {house.name}</span>
        <span>Question {currentQ + 1} / {total}</span>
      </div>

      <div className="progressWrap">
        <div className="progressFill" style={{ width: `${(currentQ / total) * 100}%` }} />
      </div>

      <p className="questionText">{q.q}</p>

      <div className="optionsGrid">
        {q.opts.map((opt, i) => (
          <button
            key={i}
            className={btnClass(i)}
            disabled={revealed !== null}
            onClick={e => handleClick(i, e.currentTarget)}
          >
            <span className="optSigil">{house.sigil}</span>{opt}
          </button>
        ))}
      </div>
    </div>
  );
}
