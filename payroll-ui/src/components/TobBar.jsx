// Topbar Component


export default const  Topbar = ({ sidebarOpen, setSidebarOpen }) => {
    return (
      <div className="topbar">
        <button 
          className="menu-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </button>
        <div className="topbar-title">Employee Management System</div>
      </div>
    );
  };