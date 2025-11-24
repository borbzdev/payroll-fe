import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Dashboard Component
const Dashboard = () => {
  const [lateToday] = useState(3);
  const [absentToday] = useState(2);

  return (
    <div className="page-content">
      <h1 className="page-title">Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card stat-card-danger">
          <div className="stat-content">
            <div>
              <div className="stat-number">{lateToday}</div>
              <div className="stat-label">Late Today</div>
            </div>
            <div className="stat-icon">⏰</div>
          </div>
        </div>

        <div className="stat-card stat-card-warning">
          <div className="stat-content">
            <div>
              <div className="stat-number">{absentToday}</div>
              <div className="stat-label">Absent Today</div>
            </div>
            <div className="stat-icon">👥</div>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2 className="section-title">Quick Actions</h2>
        <div className="action-buttons">
          <Link to="/payroll" className="action-btn action-btn-primary">
            <span className="btn-icon">💰</span>
            Create Payroll
          </Link>
          <Link to="/employee" className="action-btn action-btn-secondary">
            <span className="btn-icon">➕</span>
            Add Employee
          </Link>
        </div>
      </div>
    </div>
  );
};


export default Dashboard;