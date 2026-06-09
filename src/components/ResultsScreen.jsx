'use client';
import { useEffect, useRef } from 'react';
import { VERDICTS } from '../data/questions';
import { triggerSparkle } from './SparkleCanvas';

export default function ResultsScreen({ playerName, house, score, total, answers, onRestart }) {
  const ringRef = useRef(null);
  const wrong = total - score;
  const pct   = Math.round((score / total) * 100);
  const verdict = VERDICTS.find(([lo, hi]) => score >= lo && score <= hi);

  // History from localStorage
  useEffect(() => {
    // Save score
    const history = JSON.parse(localStorage.getItem('got_scores') || '[]');
    history.unshift({ name: playerName, house: house.name, score, total, date: new Date().toLocaleDateString() });
    if (history.length > 10) history.length = 10;
    localStorage.setItem('got_scores', JSON.stringify(history));

    // Animate ring
    const circumference = 326.7;
    const offset = circumference - (score / total) * circumference;
    setTimeout(() => {
      if (ringRef.current) ringRef.current.style.strokeDashoffset = offset;
    }, 120);

    // Celebration sparkle
    setTimeout(() => {
      triggerSparkle(
        { left: window.innerWidth / 2 - 60, top: window.innerHeight / 3, width: 120, height: 60 },
        120, ['#f0c040', '#c9a84c', '#ffffff', '#ff9900', '#ffe680', '#c0392b', '#8b5e1a']
      );
    }, 300);
  }, []);

  const history = typeof window !== 'undefined'
    ? JSON.parse(localStorage.getItem('got_scores') || '[]')
    : [];

  return (
    <div className="screen">
      {/* SVG gradient */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#8b5e1a" />
            <stop offset="100%" stopColor="#f0c040" />
          </linearGradient>
        </defs>
      </svg>

      {/* Banner */}
      <div className="resultsBanner">
        <div className="resultsSigilBig">{house.sigil}</div>
        <h1 className="resultsTitle">The Verdict Is Rendered</h1>
        <p className="resultsPlayer">{playerName} of {house.name}</p>
      </div>

      {/* Score ring */}
      <div className="scoreRingWrap">
        <svg className="scoreRing" viewBox="0 0 120 120">
          <circle className="ringBg"   cx="60" cy="60" r="52" />
          <circle className="ringFill" cx="60" cy="60" r="52" ref={ringRef} />
        </svg>
        <div className="ringInner">
          <div className="ringNumber">{score}</div>
          <div className="ringDenom">/ {total}</div>
        </div>
      </div>

      {/* Stats */}
      <div className="statRow">
        <div className="statBox correctStat">
          <span className="statNum">{score}</span>
          <span className="statLbl">Correct</span>
        </div>
        <div className="statBox wrongStat">
          <span className="statNum">{wrong}</span>
          <span className="statLbl">Wrong</span>
        </div>
        <div className="statBox pctStat">
          <span className="statNum">{pct}%</span>
          <span className="statLbl">Score</span>
        </div>
      </div>

      {/* Verdict */}
      <div className="verdict">
        <strong>{playerName}</strong> of <em>{house.name}</em><br />
        {verdict ? verdict[2] : ''}
      </div>

      {/* Breakdown */}
      <div className="historyTitle">⚔ Question Breakdown</div>
      <div className="breakdownList">
        {answers.map((a, i) => {
          const won = a.chosen === a.correct;
          return (
            <div key={i} className={`bdItem ${won ? 'bdCorrect' : 'bdWrong'}`}>
              <span>{won ? '✅' : '❌'}</span>
              <span className="bdQuestion"> {i + 1}. {a.q}</span>
              {!won && <div className="bdYour">Your answer: {a.opts[a.chosen]}</div>}
              <div className="bdRight">{won ? '✔ ' : 'Correct: '}{a.opts[a.correct]}</div>
            </div>
          );
        })}
      </div>

      {/* History */}
      <div className="historyTitle" style={{ marginTop: 18 }}>⚔ Past Challengers</div>
      <ul className="historyList">
        {history.map((h, i) => (
          <li key={i}>
            <strong>{h.name}</strong> ({h.house}) — {h.score}/{h.total} &nbsp;·&nbsp; <em>{h.date}</em>
          </li>
        ))}
      </ul>

      <button className="btn" onClick={onRestart}>⚔ Claim Another Trial ⚔</button>
    </div>
  );
}
