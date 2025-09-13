import React from 'react';
import './DashboardCard.css';

export default function DashboardCard({ icon, title, children }) {
  return (
    <div className="dashboard-card">
      <div className="dashboard-card-header">
        {icon && <span className="dashboard-card-icon">{icon}</span>}
        <span className="dashboard-card-title">{title}</span>
      </div>
      <div className="dashboard-card-content">
        {children}
      </div>
    </div>
  );
}
