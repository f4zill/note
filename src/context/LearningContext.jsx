// src/context/LearningContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { sm2 } from '../utils/spacedRepetition';

const LearningContext = createContext();

const initialState = {
  insights: JSON.parse(localStorage.getItem('insights')) || [],
  cards: JSON.parse(localStorage.getItem('cards')) || [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_INSIGHT':
      return { ...state, insights: [action.payload, ...state.insights] };
    case 'ADD_CARD':
      return { ...state, cards: [action.payload, ...state.cards] };
    case 'UPDATE_CARD':
      return {
        ...state,
        cards: state.cards.map(c => c.id === action.payload.id ? action.payload : c)
      };
    default:
      return state;
  }
}

export function LearningProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('insights', JSON.stringify(state.insights));
    localStorage.setItem('cards', JSON.stringify(state.cards));
  }, [state]);

  const addInsight = (insight) => {
    const newInsight = {
      id: Date.now(),
      content: insight.content,
      tags: insight.tags || [],
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_INSIGHT', payload: newInsight });

    const newCard = {
      id: Date.now() + Math.random(),
      insightId: newInsight.id,
      question: `Explain: ${newInsight.content.substring(0, 100)}...`,
      answer: newInsight.content,
      ease: 2.5,
      interval: 1,
      repetitions: 0,
      dueDate: new Date().toISOString(),
      lastReviewed: null,
    };
    dispatch({ type: 'ADD_CARD', payload: newCard });
  };

  const updateCardReview = (cardId, ease) => {
    const card = state.cards.find(c => c.id === cardId);
    if (!card) return;

    const scheduling = sm2(ease, card.ease, card.interval, card.repetitions);
    const nextDue = new Date();
    nextDue.setDate(nextDue.getDate() + scheduling.interval);

    const updatedCard = {
      ...card,
      ...scheduling,
      lastReviewed: new Date().toISOString(),
      dueDate: nextDue.toISOString(),
    };

    dispatch({ type: 'UPDATE_CARD', payload: updatedCard });
  };

  const getDueCards = () => {
    const now = new Date();
    return state.cards.filter(card => new Date(card.dueDate) <= now);
  };

  return (
    <LearningContext.Provider value={{
      insights: state.insights,
      cards: state.cards,
      addInsight,
      updateCardReview,
      getDueCards
    }}>
      {children}
    </LearningContext.Provider>
  );
}

export const useLearningContext = () => useContext(LearningContext);