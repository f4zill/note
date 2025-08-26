// src/pages/LibraryPage.jsx
import React, { useState } from 'react';
import InsightCard from '../components/insightcard';
import { useLearningContext } from '../context/LearningContext';

export default function LibraryPage() {
  const { insights } = useLearningContext();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = insights.filter(insight =>
    insight.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">📚 Library</h1>
      <p className="text-gray-600 mb-6">
        All your saved insights in one place. Search, review, or refine them.
      </p>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search all insights..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-gray-500 italic text-center py-6">
          {searchTerm ? "No insights match your search." : "Your library is empty. Start by adding insights!"}
        </p>
      ) : (
        <div className="space-y-4">
          {filtered.map(insight => (
            <InsightCard
              key={insight.id}
              insight={insight}
              showSaveButton={false}
              editable={false}
            />
          ))}
        </div>
      )}
    </div>
  );
}