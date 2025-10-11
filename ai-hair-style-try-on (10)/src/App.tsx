import React, { useState, useCallback } from 'react';
import HomePage from './pages/HomePage';
import LoginScreen from './components/LoginScreen';
import TryOnPage from './pages/TryOnPage';

export type Page = 'home' | 'login' | 'tryon';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigateTo = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  const handleLoginSuccess = useCallback(() => {
    navigateTo('tryon');
  }, [navigateTo]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigateTo} />;
      case 'login':
        return <LoginScreen onLoginSuccess={handleLoginSuccess} onNavigateBack={() => navigateTo('home')} />;
      case 'tryon':
        return <TryOnPage onNavigate={navigateTo} />;
      default:
        return <HomePage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="font-sans">
      {renderPage()}
    </div>
  );
};

export default App;
