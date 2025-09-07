import React, { useState } from "react";
import b2Words from "./b2Words";
import "./App.css";

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const [answerColor, setAnswerColor] = useState("");

  const currentCard = b2Words[currentIndex];

  const handleFlip = () => {
    setShowBack(!showBack);
    setAnswerColor("");
  };

  const handleAnswer = (isCorrect) => {
    setAnswerColor(isCorrect ? "green" : "red");
    setTimeout(() => {
      setShowBack(false);
      setAnswerColor("");
      setCurrentIndex((prev) => (prev + 1) % b2Words.length);
    }, 1000);
  };

  return (
    <div className="app">
      <h1>German B2 Flashcards</h1>
      <div className="flashcard-container" style={{ borderColor: answerColor }}>
        <div className="flashcard" onClick={handleFlip}>
          {showBack ? currentCard.back : currentCard.front}
        </div>
      </div>
      {showBack && (
        <div className="buttons">
          <button onClick={() => handleAnswer(true)}>✅ صحيح</button>
          <button onClick={() => handleAnswer(false)}>❌ خطأ</button>
        </div>
      )}
    </div>
  );
}
