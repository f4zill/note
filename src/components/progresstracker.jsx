// src/components/ProgressTracker.js
import React from 'react';
import { useLearningContext } from '../context/LearningContext';
import { format } from 'date-fns';

export default function ProgressTracker() {
  const { cards } = useLearningContext();

  // Calculate stats
  const totalCards = cards.length;
  const reviewedToday = cards.filter(
    (card) => card.lastReviewed && 
    format(new Date(card.lastReviewed), 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
  ).length;

  const currentStreak = calculateStreak(cards);
  const longestStreak = calculateLongestStreak(cards);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Your Progress</h2>
      
      <div className="space-y-4">
        <StatItem label="Total Flashcards" value={totalCards} color="blue" />
        <StatItem label="Reviewed Today" value={reviewedToday} color="green" />
        <div>
          <p className="text-sm text-gray-600">Current Streak</p>
          <p className="text-2xl font-bold text-orange-500">{currentStreak} days</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Best Streak</p>
          <p className="text-lg font-semibold text-gray-700">{longestStreak} days</p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t">
        <p className="text-xs text-gray-500">
          Keep going! Consistency beats intensity 🌱
        </p>
      </div>
    </div>
  );
}

// Helper: Calculate current streak
function calculateStreak(cards) {
  const reviewDates = cards
    .filter(card => card.lastReviewed)
    .map(card => new Date(card.lastReviewed))
    .sort((a, b) => b - a); // newest first

  if (reviewDates.length === 0) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let currentStreak = 0;
  let expectedDate = today;

  for (let date of reviewDates) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);

    if (d.getTime() === expectedDate.getTime()) {
      currentStreak++;
      expectedDate.setDate(expectedDate.getDate() - 1);
    } else if (d < expectedDate) {
      break; // gap found
    }
  }

  return currentStreak;
}

// Helper: Calculate longest streak (optional enhancement)
function calculateLongestStreak(cards) {
  const reviewDates = cards
    .filter(card => card.lastReviewed)
    .map(card => {
      const d = new Date(card.lastReviewed);
      d.setHours(0, 0, 0, 0);
      return d.getTime();
    })
    .sort((a, b) => a - b);

  if (reviewDates.length === 0) return 0;

  let maxStreak = 0;
  let currentStreak = 0;
  let prevDate = null;

  for (let time of reviewDates) {
    const date = new Date(time);
    if (prevDate === null) {
      currentStreak = 1;
    } else {
      const diffTime = date - prevDate;
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      if (diffDays === 1) {
        currentStreak++;
      } else if (diffDays > 1) {
        maxStreak = Math.max(maxStreak, currentStreak);
        currentStreak = 1;
      }
      // if same day, just continue
    }
    prevDate = date;
  }

  return Math.max(maxStreak, currentStreak);
}

// Reusable Stat Item
function StatItem({ label, value, color }) {
  const colorClasses = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    red: 'text-red-600',
    purple: 'text-purple-600'
  };

  return (
    <div>
      <p className="text-sm text-gray-600">{label}</p>
      <p className={`text-2xl font-bold ${colorClasses[color] || 'text-gray-800'}`}>
        {value}
      </p>
    </div>
  );
}