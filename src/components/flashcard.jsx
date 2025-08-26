// src/components/Flashcard.jsx
import React from 'react';

export default function Flashcard({ card, isFlipped, onFlip }) {
  return (
    <div
      className="relative w-full max-w-lg h-64 mx-auto cursor-pointer"
      onClick={onFlip}
    >
      <div
        className={`absolute inset-0 bg-white p-6 rounded-xl shadow-lg transition-transform duration-500 ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        style={{ backfaceVisibility: 'hidden' }}
      >
        <h3 className="text-xl font-semibold">Question</h3>
        <p className="mt-4">{card.question || card.content.slice(0, 120) + '...'}</p>
      </div>

      <div
        className={`absolute inset-0 bg-blue-600 text-white p-6 rounded-xl shadow-lg transition-transform duration-500 ${
          isFlipped ? '' : 'rotate-y-180'
        }`}
        style={{ backfaceVisibility: 'hidden' }}
      >
        <h3 className="text-xl font-semibold">Answer</h3>
        <p className="mt-4">{card.answer || card.content}</p>
      </div>
    </div>
  );
}