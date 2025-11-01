// src/components/Layout.jsx

import { useState } from 'react';
import { Outlet } from 'react-router-dom'; // <--- THIS IS KEY: We use Outlet instead of importing Dashboard
import Sidebar from './Sidebar';
import Header from './Header';

// The following imports should be REMOVED if they exist:
// import Dashboard from './Dashboard'; 
// import DashboardPage from '../pages/DashboardPage';

const Layout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar 
        isCollapsed={isCollapsed} 
        toggleSidebar={() => setIsCollapsed(!isCollapsed)}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black opacity-50 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      <main className="flex-1 overflow-y-auto">
        <Header onMenuClick={() => setIsMobileMenuOpen(true)} />
        
        {/* The Outlet renders the current page (e.g., DashboardPage) */}
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;