// src/utils/spacedRepetition.js

/**
 * SM-2 Algorithm for Spaced Repetition
 * Used in Anki, SuperMemo, and other flashcard systems
 *
 * @param {number} easeFactor - User grade: 1 (Again) to 4 (Easy)
 * @param {number} currentEF - Current ease factor (default 2.5)
 * @param {number} currentInterval - Current interval in days
 * @param {number} repetitions - Number of consecutive correct reviews
 * @returns {object} - New { ease, interval, repetitions }
 */
export function sm2(easeFactor, currentEF = 2.5, currentInterval = 0, repetitions = 0) {
  let ease = currentEF;
  let interval = currentInterval;
  let reps = repetitions;

  // Update ease factor based on user's grade
  if (easeFactor < 3) {
    // "Again" or "Hard" — reset learning
    reps = 0;
    interval = 1; // Review again tomorrow
  } else {
    // "Good" or "Easy" — increase interval
    reps += 1;

    if (reps === 1) {
      interval = 1; // First review: 1 day
    } else if (reps === 2) {
      interval = 6; // Second review: 6 days
    } else {
      interval = Math.round(currentInterval * currentEF); // Grow by ease
    }

    // Adjust ease factor
    ease = currentEF + (0.1 - (5 - easeFactor) * (0.08 + (5 - easeFactor) * 0.02));
    ease = Math.max(1.3, ease); // Minimum ease factor
  }

  return {
    ease: parseFloat(ease.toFixed(2)),
    interval: Math.max(1, Math.round(interval)),
    repetitions: reps,
  };
}