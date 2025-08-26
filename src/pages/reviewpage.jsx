// src/pages/ReviewPage.jsx
import React, { useState } from 'react';
import Flashcard from '../components/flashcard';
import { useLearningContext } from '../context/LearningContext';

export default function ReviewPage() {
  const { getDueCards, updateCardReview } = useLearningContext();
  const dueCards = getDueCards();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (dueCards.length === 0) {
    return (
      <div className="text-center py-10">
        <h1 className="text-2xl font-bold text-green-600 mb-2">🎉 All caught up!</h1>
        <p className="text-gray-600">No flashcards due today. Great job staying consistent!</p>
        <a
          href="/"
          className="mt-4 inline-block px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Go to Dashboard
        </a>
      </div>
    );
  }

  const currentCard = dueCards[currentIdx];

  const handleGrade = (ease) => {
    updateCardReview(currentCard.id, ease);
    setIsFlipped(false);

    if (currentIdx < dueCards.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setTimeout(() => {
        alert("✅ Review complete! You're doing amazing!");
      }, 300);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-6">
        Flashcard Review ({currentIdx + 1} / {dueCards.length})
      </h1>

      <Flashcard
        card={currentCard}
        isFlipped={isFlipped}
        onFlip={() => setIsFlipped(!isFlipped)}
      />

      {isFlipped && (
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => handleGrade(1)}
            className="px-6 py-3 bg-red-500 text-white rounded-lg min-w-24 hover:bg-red-600"
          >
            Again
          </button>
          <button
            onClick={() => handleGrade(2)}
            className="px-6 py-3 bg-yellow-500 text-white rounded-lg min-w-24 hover:bg-yellow-600"
          >
            Hard
          </button>
          <button
            onClick={() => handleGrade(3)}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg min-w-24 hover:bg-blue-600"
          >
            Good
          </button>
          <button
            onClick={() => handleGrade(4)}
            className="px-6 py-3 bg-green-500 text-white rounded-lg min-w-24 hover:bg-green-600"
          >
            Easy
          </button>
        </div>
      )}

      {!isFlipped && dueCards.length > 1 && (
        <p className="mt-4 text-sm text-gray-500">
          Press space or click card to flip
        </p>
      )}
    </div>
  );
}
