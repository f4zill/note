// src/components/ReviewDashboard.jsx
import React from 'react';

export default function ReviewDashboard({ dueCount = 0, totalCards = 0 }) {
  // Calculate completion percentage
  const reviewedToday = Math.max(0, totalCards - dueCount);
  const progressPercent = totalCards > 0 ? (reviewedToday / totalCards) * 100 : 0;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border">
      <h2 className="text-xl font-bold mb-4 text-gray-800">📅 Today’s Review</h2>

      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Due Flashcards</span>
          <span>
            {dueCount} {dueCount === 0 ? '🎉' : ''}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
          <div
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${100 - (dueCount / totalCards) * 100 || 0}%` }}
          ></div>
        </div>

        <p className="text-sm text-gray-500">
          {reviewedToday} of {totalCards} cards reviewed
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4 text-center text-sm">
        <div className="p-3 bg-blue-50 rounded-lg">
          <p className="font-semibold text-blue-800">{totalCards}</p>
          <p className="text-blue-600">Total</p>
        </div>
        <div className="p-3 bg-green-50 rounded-lg">
          <p className="font-semibold text-green-800">{reviewedToday}</p>
          <p className="text-green-600">Done</p>
        </div>
      </div>

      {/* Motivational Message */}
      <div className="mt-5 pt-4 border-t border-gray-100">
        {dueCount === 0 ? (
          <p className="text-green-600 text-sm font-medium text-center">
            ✅ All reviews complete! Great job today!
          </p>
        ) : (
          <p className="text-gray-500 text-sm text-center">
            Keep going — every card strengthens your memory!
          </p>
        )}
      </div>
    </div>
  );
}