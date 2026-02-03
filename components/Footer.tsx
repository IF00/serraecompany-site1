
import React from 'react';
import { Linkedin, Instagram, Twitter } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onNavigate: (view: 'home' | 'contato', anchor?: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#050505] text-white pt-24 pb-12 px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <button onClick={() => onNavigate('home', 'inicio')} className="hover:opacity-80 transition-opacity mb-16">
          <Logo className="h-20 scale-125" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 w-full border-b border-white/5 pb-16 mb-12">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-600 mb-6">Localização</h4>
            <p className="text-sm text-gray-500 font-light leading-relaxed">
               R. Areião, 151 - Chácara Santo Antônio (Zona Leste)<br />
              São Paulo, SP • Brasil
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-600 mb-6">Contato Direto</h4>
            <p className="text-xl font-bold mb-2">(11) 2095-6400</p> 
            <p className="text-sm text-gray-500 font-light italic">serra@serraecompany.com.br</p>
            <button 
              onClick={() => onNavigate('contato')}
              className="mt-4 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-red-600 transition-colors"
            >
              Falar com um especialista
            </button>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-600 mb-6">Navegação</h4>
            <div className="flex flex-col gap-2 items-center md:items-end">
               <button onClick={() => onNavigate('home', 'empresa')} className="text-xs text-gray-500 hover:text-white transition-colors">A Empresa</button>
               <button onClick={() => onNavigate('home', 'servicos')} className="text-xs text-gray-500 hover:text-white transition-colors">Serviços</button>
               <button onClick={() => onNavigate('contato')} className="text-xs text-gray-500 hover:text-white transition-colors">Contato</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between w-full text-[9px] font-bold tracking-[0.3em] text-white/20 uppercase">
          <p>© {new Date().getFullYear()} Serra e Company • Todos os direitos reservados</p>
          <div className="flex gap-4 mt-6 md:mt-0">
             <Linkedin size={14} className="hover:text-white cursor-pointer" />
             <Instagram size={14} className="hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
