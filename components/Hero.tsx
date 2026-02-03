
import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';

/**
 * Seção Hero (Banner Principal)
 * Foco em impacto visual e Chamada para Ação (CTA).
 */
const Hero: React.FC = () => {
  return (
    <section className="relative pt-40 pb-24 px-8 md:px-20 overflow-hidden bg-gradient-to-br from-[#0f0f0f] via-[#1a0a0a] to-[#0f0f0f]">
      {/* 
          Elemento decorativo de fundo (Blur/Glow) 
          Cria um ponto de luz vermelha suave no canto superior direito.
      */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px] -mr-40 -mt-40"></div>
      
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
        {/* Lado Esquerdo: Textos e Botões */}
        <div className="flex-1 text-center lg:text-left">
          {/* Badge de Destaque */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-red-500 uppercase">Excelência Garantida</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
            Elevando o padrão de <span className="text-red-600 italic">confiabilidade</span>.
          </h1>
          
          <p className="text-lg text-gray-400 mb-8 leading-relaxed font-light max-w-2xl">
            Há mais de 21 anos, a Serra e Company transforma o mercado de regulação de sinistros e inspeções através de tecnologia avançada e atendimento humanizado 24h.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-sm tracking-widest flex items-center gap-2 transition-all hover:translate-x-1">
             <a href='https://sistemaserra.com.br/pages/principal.jsf'> SISTEMA SERRA</a>
            </button>

            <a href="#" className="text-white/60 hover:text-white font-bold text-xs tracking-widest transition-colors">
              VER PORTAL ISO
            </a>
          </div>
        </div>

        {/* Lado Direito: Card Flutuante (Glassmorphism) */}
        <div className="lg:w-[350px]">
          <div className="glass p-8 rounded-2xl border-white/5 shadow-2xl relative overflow-hidden group">
            {/* Glow interno que aparece ao passar o mouse */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/20 rounded-full blur-3xl group-hover:bg-red-600/40 transition-all duration-500"></div>
            
            <Clock className="text-red-600 mb-6" size={40} />
            <h3 className="text-xs font-bold text-red-500 uppercase tracking-[0.3em] mb-2">Plantão 24 horas</h3>
            <p className="text-3xl font-black text-white mb-1">0800 770 6607</p>
            <p className="text-sm text-gray-500 font-light leading-relaxed">
              Suporte imediato para sinistros, vistorias e assistência emergencial em todo o Brasil.
            </p>
            
            {/* Status Online */}
            <div className="mt-6 pt-6 border-t border-white/5">
              <div className="flex items-center justify-between text-[10px] font-bold tracking-widest text-white/40">
                <span>DISPONIBILIDADE</span>
                <span className="text-green-500 uppercase">Online Agora</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
