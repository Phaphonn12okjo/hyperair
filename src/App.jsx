import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Header, Sidebar } from './components';
import Dashboard from './pages/Dashboard';
import Reports from './components/Reports';
import AboutUs from './components/AboutUs';
import Settings from './components/Settings';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const AppContent = () => {
    const location = useLocation();
    const currentPage = location.pathname === '/' ? 'Dashboard' : 
                       location.pathname.substring(1).split('/')[0].replace(/-/g, ' ');

    return (
      <div className="h-screen w-full bg-gray-50 text-gray-900">
        <div className="flex h-full">
          <Sidebar 
            active={currentPage} 
            open={sidebarOpen} 
            onClose={() => setSidebarOpen(false)} 
          />
          <div className="flex min-w-0 flex-1 flex-col">
            <Header onToggleSidebar={() => setSidebarOpen(true)} />
            <main className="flex-1">
            {/* Routes */}
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Router>
      <AppContent />
    </Router>
  );
}
