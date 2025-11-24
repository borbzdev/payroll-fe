import { BrowserRouter as Router } from 'react-router-dom';
import  Layout from './layout/Layout';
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