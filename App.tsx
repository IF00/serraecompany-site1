
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesGrid from './components/ServicesGrid';
import About from './components/About';
import Footer from './components/Footer';
import ContactPage from './components/ContactPage';

/**
 * App.tsx - Sistema de Navegação Inteligente
 */
const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'contato'>('home');
  // Estado para armazenar qual seção queremos visitar após a mudança de página
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null);

  /**
   * Função de Navegação Aprimorada
   * @param view A página destino ('home' ou 'contato')
   * @param anchor O ID da seção opcional (ex: 'servicos')
   */
  const navigateTo = (view: 'home' | 'contato', anchor?: string) => {
    setCurrentView(view);
    
    if (anchor) {
      setPendingAnchor(anchor);
    } else {
      setPendingAnchor(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  /**
   * Efeito que monitora a mudança de view.
   * Se mudamos para 'home' e temos um 'pendingAnchor', rolamos até ele.
   */
  useEffect(() => {
    if (currentView === 'home' && pendingAnchor) {
      // Pequeno timeout para garantir que o React terminou de montar os componentes
      const timer = setTimeout(() => {
        const element = document.getElementById(pendingAnchor);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setPendingAnchor(null); // Limpa o estado após rolar
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [currentView, pendingAnchor]);

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#0a0a0a]">
      <div className="w-full max-w-[1440px] shadow-2xl flex flex-col bg-[#0f0f0f] overflow-hidden">
        
        <Header onNavigate={navigateTo} />

        <main>
          {currentView === 'home' ? (
            <>
              {/* IDs essenciais para a navegação funcionar */}
              <section id="inicio"><Hero /></section>
              <section id="servicos"><ServicesGrid /></section>
              <section id="empresa"><About /></section>
            </>
          ) : (
            <ContactPage />
          )}
        </main>

        <Footer onNavigate={navigateTo} />
      </div>
    </div>
  );
};

export default App;
