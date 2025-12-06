import { useState } from 'react';
import { Header, Sidebar, Reports, AboutUs, Settings } from './components';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('Dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Reports':
        return <Reports />;
      case 'About Us':
        return <AboutUs />;
      case 'Settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="h-screen w-full bg-gray-50 text-gray-900">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
      <div className="flex h-full">
        <Sidebar
          activePage={currentPage}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onNavigate={setCurrentPage}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <Header onToggleSidebar={() => setSidebarOpen(true)} />
          <main className="flex-1 overflow-auto">
            {renderPage()}
          </main>
        </div>
      </div>
      
    </div>
  );
}