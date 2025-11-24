import React, { useState } from 'react';

export const Layout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
  
    return (
      <div className="app">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="main-content">
          <Topbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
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
    );};
  