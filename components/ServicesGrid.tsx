
import React from 'react';

/**
 * Definição dos serviços oferecidos.
 * Centralizado aqui para facilitar adicionar ou remover novos cards.
 */
const services = [
  {
    title: 'COMPANY',
    subtitle: 'TERRA',
    color: 'border-green-500/50 text-green-500',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80',
    desc: 'Transporte Rodoviário & Logística'
  },
  {
    title: 'COMPANY',
    subtitle: 'AR',
    color: 'border-cyan-400/50 text-cyan-400',
    image: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=800&q=80',
    desc: 'Cargas Aéreas & Manuseio'
  },
  {
    title: 'COMPANY',
    subtitle: 'MAR',
    color: 'border-blue-500/50 text-blue-500',
    image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=800&q=80',
    desc: 'Operações Portuárias & Marítimas'
  },
  {
    title: 'COMPANY',
    subtitle: 'PROPERTY',
    color: 'border-gray-400/50 text-gray-400',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    desc: 'Infraestrutura & Imóveis'
  },
];

/**
 * Grid de Serviços
 * Exibe cards interativos que expandem ao passar o mouse.
 */
const ServicesGrid: React.FC = () => {
  return (
    <section className="bg-black py-1">
      {/* Layout Grid responsivo: 1 col mobile, 2 col tablet, 4 col desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full">
        {services.map((service, index) => (
          <div key={index} className="relative group overflow-hidden h-[450px] cursor-pointer">
            
            {/* Imagem de Fundo com Zoom no Hover */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105 group-hover:scale-110"
              style={{ backgroundImage: `url(${service.image})` }}
            />
            
            {/* Overlays de gradiente para garantir leitura do texto branco */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 group-hover:via-black/20 group-hover:to-transparent transition-all duration-500" />
            
            {/* Conteúdo Informativo (fica na parte inferior) */}
            <div className="absolute inset-0 p-10 flex flex-col justify-end">
              <div className="overflow-hidden">
                {/* Texto de descrição que "sobe" no hover */}
                <p className="text-[10px] font-bold tracking-[0.3em] text-white/50 mb-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {service.desc}
                </p>
                
                {/* Título com cores dinâmicas baseadas no objeto de serviço */}
                <h3 className="text-3xl font-black italic tracking-tighter flex flex-col gap-0 mb-2">
                  <span className="text-white">{service.title}</span>
                  <span className={service.color.split(' ')[1]}>{service.subtitle}</span>
                </h3>
                
                {/* Linha decorativa que desliza para dentro */}
                <div className={`w-12 h-[2px] border-b-2 ${service.color.split(' ')[0]} transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700`}></div>
              </div>
            </div>

            {/* Efeito de borda interna (moldura) que aparece ao focar */}
            <div className="absolute inset-0 border-[0px] group-hover:border-[12px] border-white/5 transition-all duration-300"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesGrid;
