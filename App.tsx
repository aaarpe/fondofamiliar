
import React, { useState, useEffect } from 'react';
import { Session } from '@supabase/supabase-js';
import { supabase } from './supabaseClient';
import { AppView, FundData } from './types';
import LandingPage from './components/LandingPage';
import CreateFundPage from './components/CreateFundPage';
import FundDetailPage from './components/FundDetailPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';

const INITIAL_FUND: FundData = {
  title: "Matrimonio de Ana & Luis",
  category: "Boda & Celebración",
  goal: 20000,
  raised: 12450,
  deadline: "2024-10-15",
  description: "Estamos muy emocionados de empezar esta nueva etapa juntos. Tu presencia es nuestro mejor regalo, pero si deseas contribuir a nuestro sueño de la casa propia y luna de miel, te lo agradeceremos de corazón.",
  image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
  creatorName: "Ana & Luis",
  creatorAvatar: "https://i.pravatar.cc/150?u=ana",
  location: "Cartagena, Colombia",
  dressCode: "Formal"
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [session, setSession] = useState<Session | null>(null);
  const [fundData, setFundData] = useState<FundData>(INITIAL_FUND);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const navigateTo = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleUpdateFund = (newData: Partial<FundData>) => {
    setFundData(prev => ({ ...prev, ...newData }));
  };

  return (
    <div className="min-h-screen">
      {currentView === AppView.LANDING && (
        <LandingPage
          onCreateStart={() => session ? navigateTo(AppView.CREATE) : navigateTo(AppView.LOGIN)}
          onExplore={() => navigateTo(AppView.DETAIL)}
          onLogin={() => navigateTo(AppView.LOGIN)}
          onRegister={() => navigateTo(AppView.REGISTER)}
          session={session}
        />
      )}

      {currentView === AppView.LOGIN && (
        <LoginPage
          onLoginSuccess={() => navigateTo(AppView.LANDING)}
          onRegisterClick={() => navigateTo(AppView.REGISTER)}
        />
      )}

      {currentView === AppView.REGISTER && (
        <RegisterPage
          onLoginClick={() => navigateTo(AppView.LOGIN)}
          onSuccess={() => navigateTo(AppView.LANDING)}
        />
      )}

      {currentView === AppView.CREATE && (
        <CreateFundPage
          fundData={fundData}
          onUpdateFund={handleUpdateFund}
          onCancel={() => navigateTo(AppView.LANDING)}
          onLaunch={() => navigateTo(AppView.DETAIL)}
          session={session}
        />
      )}

      {currentView === AppView.DETAIL && (
        <FundDetailPage
          fundData={fundData}
          onBack={() => navigateTo(AppView.LANDING)}
        />
      )}
    </div>
  );
};

export default App;
