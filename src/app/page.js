'use client';
import { useState, useCallback } from 'react';
import SparkleCanvas from '../components/SparkleCanvas';
import WelcomeScreen from '../components/WelcomeScreen';
import HouseScreen   from '../components/HouseScreen';
import QuizScreen    from '../components/QuizScreen';
import ResultsScreen from '../components/ResultsScreen';
import { ALL_QUESTIONS } from '../data/questions';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const SCREENS = { WELCOME: 'welcome', HOUSE: 'house', QUIZ: 'quiz', RESULTS: 'results' };

export default function Home() {
  const [screen,     setScreen]     = useState(SCREENS.WELCOME);
  const [playerName, setPlayerName] = useState('');
  const [house,      setHouse]      = useState(null);
  const [questions,  setQuestions]  = useState([]);
  const [currentQ,   setCurrentQ]   = useState(0);
  const [score,      setScore]      = useState(0);
  const [answers,    setAnswers]    = useState([]);

  // Welcome → House
  function handleNameSubmit(name) {
    setPlayerName(name);
    setScreen(SCREENS.HOUSE);
  }

  // House → Quiz
  function handleHouseSelect(selectedHouse) {
    const qs = shuffle(ALL_QUESTIONS).slice(0, 15);
    setHouse(selectedHouse);
    setQuestions(qs);
    setCurrentQ(0);
    setScore(0);
    setAnswers([]);
    setScreen(SCREENS.QUIZ);
  }

  // Quiz answer
  function handleAnswer(chosen, correct, q) {
    const isCorrect = chosen === correct;
    if (isCorrect) setScore(s => s + 1);
    setAnswers(prev => [...prev, { q: q.q, chosen, correct: q.a, opts: q.opts }]);

    const next = currentQ + 1;
    if (next < questions.length) {
      setCurrentQ(next);
    } else {
      setScreen(SCREENS.RESULTS);
    }
  }

  // Restart
  function handleRestart() {
    setPlayerName('');
    setHouse(null);
    setScreen(SCREENS.WELCOME);
  }

  return (
    <>
      <SparkleCanvas />

      <div className="card">
        {screen === SCREENS.WELCOME && (
          <WelcomeScreen onNext={handleNameSubmit} />
        )}
        {screen === SCREENS.HOUSE && (
          <HouseScreen onStart={handleHouseSelect} />
        )}
        {screen === SCREENS.QUIZ && questions.length > 0 && (
          <QuizScreen
            questions={questions}
            house={house}
            currentQ={currentQ}
            onAnswer={handleAnswer}
          />
        )}
        {screen === SCREENS.RESULTS && (
          <ResultsScreen
            playerName={playerName}
            house={house}
            score={score}
            total={questions.length}
            answers={answers}
            onRestart={handleRestart}
          />
        )}
      </div>
    </>
  );
}
