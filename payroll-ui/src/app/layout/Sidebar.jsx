import React from 'react';
import { useLocation, Link } from 'react-router-dom';
// Sidebar Component
function Sidebar  ({ sidebarOpen, setSidebarOpen, sidebarCollapsed })  {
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
        <div className="sidebar-title">{sidebarCollapsed ? 'A' : 'Admin'}</div>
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

export default Sidebar;