// src/components/InsightCard.jsx
import React from 'react';

export default function InsightCard({ insight, onSave }) {
  return (
    <div className="border p-4 rounded-lg bg-white shadow-sm mb-3 hover:shadow transition-shadow">
      <p className="text-gray-800 mb-3">{insight.content}</p>
      <button
        onClick={() => onSave(insight)}
        className="text-sm px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
      >
        ➕ Save as Flashcard
      </button>
    </div>
  );
}