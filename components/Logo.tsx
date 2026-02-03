
import React from 'react';
import logoImage from './logo.png';

interface LogoProps {
  className?: string; // Classe CSS para controlar o tamanho (ex: h-12)
  showText?: boolean; // Define se o nome da empresa aparece ao lado do ícone
  lightText?: boolean; // Define se o texto é claro (para fundo escuro) ou escuro
}

/**
 * Componente Logo
 * Usa imagem PNG para o logo.
 */
const Logo: React.FC<LogoProps> = ({ className = "h-10", showText = true, lightText = true }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img src={logoImage} alt="Logo Serra & Company" className="h-full w-auto" />
      
      {showText && (
        <div className="flex flex-col">
          <span className={`text-lg font-light tracking-[0.2em] leading-none uppercase ${lightText ? 'text-white/60' : 'text-gray-400'}`}>
            Serra e
          </span>
          <span className={`text-xl font-black tracking-tighter leading-none uppercase italic ${lightText ? 'text-white' : 'text-gray-900'}`}>
            Company
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
