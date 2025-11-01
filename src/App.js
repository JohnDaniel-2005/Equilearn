import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LandingPage from './components/LandingPage';
import AccessibilitySelector from './components/AccessibilitySelector';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('accessibility-setup');
  const [accessibilityMode, setAccessibilityMode] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Handle navigation between pages
  const handleNavigate = (page) => {
    setIsLoading(true);
    
    // Simulate loading time for smooth transitions
    setTimeout(() => {
      setCurrentPage(page);
      setIsLoading(false);
    }, 500);
  };

  // Handle accessibility selection
  const handleAccessibilitySelect = (option) => {
    setAccessibilityMode(option.id);
    
    // Store accessibility preference
    localStorage.setItem('equilearn_accessibility', option.id);
    
    // Navigate to landing page first
    setTimeout(() => {
      handleNavigate('landing');
    }, 2000);
  };

  // Load saved accessibility preference
  useEffect(() => {
    const savedMode = localStorage.getItem('equilearn_accessibility');
    if (savedMode) {
      setAccessibilityMode(savedMode);
    }
  }, []);

  // Loading screen component
  const LoadingScreen = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center z-50"
    >
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full mx-auto mb-4"
        />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-white mb-2"
        >
          EquiLearn
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-300"
        >
          Loading your accessible learning experience...
        </motion.p>
      </div>
    </motion.div>
  );

  // Page transition wrapper
  const PageTransition = ({ children }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );

  // Render current page
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <PageTransition>
            <LandingPage 
              onNavigate={handleNavigate} 
              accessibilityMode={accessibilityMode}
            />
          </PageTransition>
        );
      
      case 'accessibility-setup':
        return (
          <PageTransition>
            <AccessibilitySelector onSelect={handleAccessibilitySelect} />
          </PageTransition>
        );
      
      case 'login':
        return (
          <PageTransition>
            <LoginPage 
              onNavigate={handleNavigate} 
              accessibilityMode={accessibilityMode}
            />
          </PageTransition>
        );
      
      case 'dashboard':
        return (
          <PageTransition>
            <Dashboard 
              accessibilityMode={accessibilityMode}
              onNavigate={handleNavigate}
            />
          </PageTransition>
        );
      
      default:
        return (
          <PageTransition>
            <LandingPage onNavigate={handleNavigate} />
          </PageTransition>
        );
    }
  };

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" />
        ) : (
          <div key={currentPage}>
            {renderCurrentPage()}
          </div>
        )}
      </AnimatePresence>

      {/* Global Accessibility Announcements */}
      <div 
        id="accessibility-announcements" 
        className="sr-only" 
        aria-live="polite" 
        aria-atomic="true"
      />

      {/* Skip to main content link for screen readers */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Skip to main content
      </a>

      {/* Main content wrapper */}
      <main id="main-content" className="min-h-screen">
        {/* Content is rendered above */}
      </main>
    </div>
  );
}

export default App;