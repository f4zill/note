import React from "react";
import ProgressTracker from "../components/progresstracker";
import ReviewDashboard from "../components/reviewdash";
import { useLearningContext } from "../context/LearningContext";

export default function Dashboard() {
  const { insights, getDueCards } = useLearningContext();
  const dueToday = getDueCards().length;

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard</h1>

      <div className="dashboard-grid">
        <ProgressTracker />
        <ReviewDashboard dueCount={dueToday} totalCards={insights.length} />
      </div>

      <div>
        <h2 className="dashboard-subtitle">Quick Actions</h2>
        <div className="dashboard-actions">
          <LinkButton to="/understand">➕ Add New Insight</LinkButton>
          <LinkButton to="/review">🔁 Review Cards ({dueToday})</LinkButton>
          <LinkButton to="/library">📚 View Library</LinkButton>
        </div>
      </div>
    </div>
  );
}

// Reusable styled link button
function LinkButton({ to, children }) {
  return (
    <a href={to} className="link-button">
      {children}
    </a>
  );
}
