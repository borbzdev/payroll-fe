import React, { useState } from 'react';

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
      <div className="topbar-title">Payroll Management System</div>
      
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

export default Topbar;