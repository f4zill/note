// src/pages/UnderstandPage.jsx
import React, { useState } from 'react';
import Editor from '../components/editor.jsx';
import InsightCard from '../components/insightcard.jsx';
import { useLearningContext } from '../context/LearningContext.jsx';

export default function UnderstandPage() {
  const { addInsight } = useLearningContext();
  const [insights, setInsights] = useState([]);

  const onExtractInsights = (text) => {
    if (!text.trim()) return;

    const sentences = text
      .split(/(?<=[.!?])\s+/)
      .map(s => s.trim())
      .filter(s => s.length > 20 && s.split(' ').length > 5);

    const extracted = sentences.map((sentence, i) => ({
      id: Date.now() + i,
      content: sentence,
      tags: [],
      createdAt: new Date().toISOString(),
    }));

    setInsights(extracted);
  };

  const handleSave = (insight) => {
    if (addInsight) {
      addInsight(insight);
      setInsights(prev => prev.filter(i => i.id !== insight.id));
    } else {
      console.error("addInsight is not available");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🧠 Understand</h1>
      <p className="text-gray-600 mb-6">
        Paste any text — article, notes, book excerpt — and we’ll help you extract key insights.
      </p>

      <Editor onExtract={onExtractInsights} />

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Extracted Insights</h2>
        {insights.length === 0 ? (
          <p className="text-gray-500 italic">Write or paste something to extract insights.</p>
        ) : (
          <div className="space-y-3">
            {insights.map(insight => (
              <InsightCard
                key={insight.id}
                insight={insight}
                onSave={handleSave}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}