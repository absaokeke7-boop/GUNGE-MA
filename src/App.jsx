import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BottomNav, TopHeader } from './components/Navigation';
import { Toast } from './components/Toast';
import { NAV_ITEMS } from './data/homeData';
import { HomePage } from './pages/HomePage';

const PAGE_ROUTES = {
  accueil: HomePage
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState('accueil');
  const [toastState, setToastState] = useState({ message: '', visible: false });
  const timerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastState({ message, visible: true });
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToastState((prev) => ({ ...prev, visible: false }));
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleNavigate(routeId) {
    if (!PAGE_ROUTES[routeId]) {
      const target = NAV_ITEMS.find((item) => item.id === routeId);
      const label = target ? target.label : routeId;
      showToast(`L'écran « ${label} » sera intégré avec sa maquette dédiée.`);
      return;
    }
    setActiveRoute(routeId);
  }

  const ActivePage = PAGE_ROUTES[activeRoute] || HomePage;

  return (
    <div className="app-shell">
      <TopHeader activeRoute={activeRoute} onNavigate={handleNavigate} />

      <main className="page-main">
        <ActivePage onNotify={showToast} />
      </main>

      <BottomNav activeRoute={activeRoute} onNavigate={handleNavigate} />
      <Toast message={toastState.message} visible={toastState.visible} />
    </div>
  );
}
