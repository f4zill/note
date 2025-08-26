// src/components/Editor.jsx
import React, { useState } from "react";

export default function Editor({ onExtract }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim()) onExtract(text);
  };

  return (
    <div className="editor-container">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your notes, article, or thoughts here..."
        className="custom-textarea"
      />
      <button onClick={handleSubmit} className="custom-btn">
        Extract Insights
      </button>
    </div>
  );
}
