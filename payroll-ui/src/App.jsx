import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';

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

// Employee Component
const Employee = () => {
  return (
    <div className="page-content">
      <div className="blank-card">
        <h1 className="page-title">Employee</h1>
        <p className="blank-text">This page is under construction.</p>
      </div>
    </div>
  );
};

// Payroll Component
const Payroll = () => {
  return (
    <div className="page-content">
      <div className="blank-card">
        <h1 className="page-title">Payroll</h1>
        <p className="blank-text">This page is under construction.</p>
      </div>
    </div>
  );
};

// Attendance Component
const Attendance = () => {
  return (
    <div className="page-content">
      <div className="blank-card">
        <h1 className="page-title">Attendance</h1>
        <p className="blank-text">This page is under construction.</p>
      </div>
    </div>
  );
};

// Salary Component
const Salary = () => {
  return (
    <div className="page-content">
      <div className="blank-card">
        <h1 className="page-title">Salary/Compensation</h1>
        <p className="blank-text">This page is under construction.</p>
      </div>
    </div>
  );
};

// Settings Component
const Settings = () => {
  return (
    <div className="page-content">
      <div className="blank-card">
        <h1 className="page-title">Settings</h1>
        <p className="blank-text">This page is under construction.</p>
      </div>
    </div>
  );
};

// Sidebar Component
const Sidebar = ({ sidebarOpen, setSidebarOpen, sidebarCollapsed }) => {
  const location = useLocation();

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊', path: '/' },
    { id: 'employee', name: 'Employee', icon: '👥', path: '/employee' },
    { id: 'payroll', name: 'Payroll', icon: '💰', path: '/payroll' },
    { id: 'attendance', name: 'Attendance', icon: '⏰', path: '/attendance' },
    { id: 'salary', name: 'Salary/Compensation', icon: '💵', path: '/salary' },
    { id: 'settings', name: 'Settings', icon: '⚙️', path: '/settings' },
  ];

  return (
    <div className={`sidebar ${sidebarOpen ? 'open' : ''} ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-title">{sidebarCollapsed ? 'AP' : 'Admin Panel'}</div>
      </div>
      <ul className="menu-list">
        {menuItems.map((item) => (
          <li key={item.id}>
            <Link
              to={item.path}
              className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
              title={sidebarCollapsed ? item.name : ''}
            >
              <span className="menu-icon">{item.icon}</span>
              {!sidebarCollapsed && <span>{item.name}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Topbar Component
const Topbar = ({ sidebarOpen, setSidebarOpen, sidebarCollapsed, setSidebarCollapsed }) => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuOpen && !event.target.closest('.user-profile')) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [userMenuOpen]);

  return (
    <div className="topbar">
      <button 
        className="menu-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ☰
      </button>
      <button 
        className="collapse-toggle"
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
      >
        {sidebarCollapsed ? '☰' : '◀'}
      </button>
      <div className="topbar-title">Employee Management System</div>
      
      <div className="topbar-right">
        <div className="user-profile">
          <button 
            className="user-button"
            onClick={() => setUserMenuOpen(!userMenuOpen)}
          >
            <div className="user-avatar">JD</div>
          </button>
          
          {userMenuOpen && (
            <div className="user-dropdown">
              <div className="dropdown-header">
                <div className="dropdown-avatar">JD</div>
                <div className="dropdown-user-info">
                  <div className="dropdown-name">John Doe</div>
                  <div className="dropdown-email">john.doe@company.com</div>
                </div>
              </div>
              <div className="dropdown-divider"></div>
              <div className="dropdown-item" onClick={() => console.log('Profile clicked')}>
                <span className="dropdown-icon">👤</span>
                <span>Profile</span>
              </div>
              <div className="dropdown-divider"></div>
              <div className="dropdown-item logout" onClick={() => console.log('Logout clicked')}>
                <span className="dropdown-icon">🚪</span>
                <span>Logout</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main Layout Component
const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="app">
      <Sidebar 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen}
        sidebarCollapsed={sidebarCollapsed}
      />
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Topbar 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen}
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
        />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/employee" element={<Employee />} />
          <Route path="/payroll" element={<Payroll />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/salary" element={<Salary />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  return (
    <Router>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background: #121212;
          color: #e0e0e0;
        }

        .app {
          display: flex;
          min-height: 100vh;
        }

        .sidebar {
          width: 250px;
          background: #1e1e1e;
          border-right: 1px solid #2e2e2e;
          position: fixed;
          height: 100vh;
          overflow-y: auto;
          transition: all 0.3s ease;
        }

        .sidebar.collapsed {
          width: 70px;
        }

        .sidebar.collapsed .sidebar-title {
          text-align: center;
        }

        .sidebar.collapsed .menu-item {
          justify-content: center;
        }

        .sidebar-header {
          padding: 24px 20px;
          border-bottom: 1px solid #2e2e2e;
        }

        .sidebar-title {
          font-size: 20px;
          font-weight: 600;
          color: #90caf9;
        }

        .menu-list {
          list-style: none;
          padding: 16px 0;
        }

        .menu-item {
          margin: 4px 12px;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.2s;
          color: #b0b0b0;
          text-decoration: none;
        }

        .menu-item:hover {
          background: #2e2e2e;
          color: #e0e0e0;
        }

        .menu-item.active {
          background: #1976d2;
          color: #fff;
        }

        .menu-icon {
          font-size: 20px;
        }

        .main-content {
          flex: 1;
          margin-left: 250px;
          transition: margin-left 0.3s ease;
        }

        .main-content.sidebar-collapsed {
          margin-left: 70px;
        }

        .topbar {
          background: #1e1e1e;
          border-bottom: 1px solid #2e2e2e;
          padding: 16px 24px;
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .topbar-right {
          margin-left: auto;
        }

        .collapse-toggle {
          display: block;
          background: none;
          border: none;
          color: #e0e0e0;
          font-size: 24px;
          cursor: pointer;
          padding: 8px;
          border-radius: 4px;
          transition: background 0.2s;
        }

        .collapse-toggle:hover {
          background: #2e2e2e;
        }

        .user-profile {
          position: relative;
        }

        .user-button {
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
          transition: all 0.2s;
        }

        .user-button:hover .user-avatar {
          background: #1565c0;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          background: #1976d2;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-weight: 600;
          color: white;
          transition: background 0.2s;
        }

        .user-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          background: #1e1e1e;
          border: 1px solid #2e2e2e;
          border-radius: 12px;
          min-width: 300px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
          z-index: 1000;
          overflow: hidden;
          animation: dropdownSlide 0.2s ease-out;
        }

        @keyframes dropdownSlide {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dropdown-header {
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          background: #252525;
        }

        .dropdown-avatar {
          width: 56px;
          height: 56px;
          background: #1976d2;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: 600;
          color: white;
          flex-shrink: 0;
        }

        .dropdown-user-info {
          flex: 1;
          min-width: 0;
        }

        .dropdown-name {
          font-size: 16px;
          font-weight: 600;
          color: #e0e0e0;
          margin-bottom: 4px;
        }

        .dropdown-email {
          font-size: 14px;
          color: #b0b0b0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .dropdown-item {
          padding: 14px 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          transition: background 0.2s;
          color: #e0e0e0;
          font-size: 14px;
        }

        .dropdown-item:hover {
          background: #2e2e2e;
        }

        .dropdown-item.logout {
          color: #f44336;
        }

        .dropdown-item.logout:hover {
          background: rgba(244, 67, 54, 0.1);
        }

        .dropdown-icon {
          font-size: 20px;
          width: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dropdown-divider {
          height: 1px;
          background: #2e2e2e;
        }

        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: #e0e0e0;
          font-size: 24px;
          cursor: pointer;
          padding: 8px;
        }

        .topbar-title {
          font-size: 18px;
          font-weight: 500;
        }

        .page-content {
          padding: 32px;
        }

        .page-title {
          font-size: 32px;
          margin-bottom: 32px;
          font-weight: 600;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: #1e1e1e;
          border-radius: 12px;
          padding: 24px;
          border: 1px solid #2e2e2e;
        }

        .stat-card-danger {
          background: linear-gradient(135deg, #d32f2f 0%, #c62828 100%);
        }

        .stat-card-warning {
          background: linear-gradient(135deg, #f57c00 0%, #ef6c00 100%);
        }

        .stat-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .stat-number {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 18px;
          opacity: 0.9;
        }

        .stat-icon {
          font-size: 60px;
          opacity: 0.3;
        }

        .quick-actions {
          background: #1e1e1e;
          border-radius: 12px;
          padding: 24px;
          border: 1px solid #2e2e2e;
        }

        .section-title {
          font-size: 24px;
          margin-bottom: 24px;
          font-weight: 600;
        }

        .action-buttons {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .action-btn {
          padding: 16px 24px;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
          text-decoration: none;
        }

        .action-btn-primary {
          background: #1976d2;
          color: white;
        }

        .action-btn-primary:hover {
          background: #1565c0;
          transform: translateY(-2px);
        }

        .action-btn-secondary {
          background: transparent;
          color: #90caf9;
          border: 2px solid #1976d2;
        }

        .action-btn-secondary:hover {
          background: rgba(25, 118, 210, 0.1);
          transform: translateY(-2px);
        }

        .btn-icon {
          font-size: 20px;
        }

        .blank-card {
          background: #1e1e1e;
          border-radius: 12px;
          padding: 32px;
          border: 1px solid #2e2e2e;
        }

        .blank-text {
          color: #b0b0b0;
          font-size: 16px;
          margin-top: 16px;
        }

        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
          }

          .sidebar.open {
            transform: translateX(0);
            z-index: 1000;
          }

          .main-content {
            margin-left: 0;
          }

          .main-content.sidebar-collapsed {
            margin-left: 0;
          }

          .menu-toggle {
            display: block;
          }

          .collapse-toggle {
            display: none;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .page-content {
            padding: 16px;
          }
        }
      `}</style>
      <Layout />
    </Router>
  );
};

export default App;  