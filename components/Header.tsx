
import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  onNavigate: (view: 'home' | 'contato', anchor?: string) => void;
}

/**
 * Header - Versão Estática e Consistente
 * O fundo e o estilo permanecem os mesmos independentemente do scroll ou da página.
 */
const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Início', anchor: 'inicio', view: 'home' as const },
    { name: 'Empresa', anchor: 'empresa', view: 'home' as const },
    { name: 'Serviços', anchor: 'servicos', view: 'home' as const },
    { name: 'Contato', anchor: undefined, view: 'contato' as const },
  ];

  return (
    <>
      {/* 
          Navbar com estilo fixo: 
          - bg-black/95: Fundo preto quase opaco
          - backdrop-blur-md: Efeito de vidro para profundidade
          - border-b: Linha sutil para separar do conteúdo
          - py-4: Altura constante
      */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/95 backdrop-blur-md py-4 border-b border-white/5 shadow-2xl transition-all duration-300">
        <div className="max-w-[1440px] mx-auto px-8 flex items-center justify-between">
          <button 
            onClick={() => onNavigate('home', 'inicio')} 
            className="hover:opacity-80 transition-opacity focus:outline-none"
          >
            <Logo className="h-12" lightText={true} />
          </button>

          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={`#${item.anchor || ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.view, item.anchor);
                }}
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70 hover:text-red-500 transition-all relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-red-500 after:transition-all hover:after:w-full"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <button className="hidden sm:flex items-center gap-2 text-[10px] font-bold tracking-widest text-white/80 hover:text-white border border-white/10 px-4 py-2 rounded-full transition-all hover:bg-white/5">
              <Globe size={14} className="text-red-500" />
              PT-BR
            </button>
            <button 
              className="lg:hidden text-white hover:text-red-500 transition-colors" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>
      
      {/* Menu Mobile */}
      <div className={`fixed inset-0 z-40 bg-black transition-all duration-500 lg:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={`#${item.anchor || ''}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.view, item.anchor);
                setIsMenuOpen(false);
              }}
              className="text-2xl font-bold uppercase tracking-[0.2em] text-white hover:text-red-500 transition-colors"
            >
              {item.name}
            </a>
          ))}
          <button 
            onClick={() => setIsMenuOpen(false)}
            className="mt-8 text-white/40 uppercase text-[10px] font-bold tracking-widest border border-white/10 px-8 py-3 rounded-full"
          >
            Fechar Menu
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;
