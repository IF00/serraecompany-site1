
import React from 'react';
import isoImage from './ISO9001.png'; // Importa a imagem ISO9001 para usar no componente

const About: React.FC = () => {
  return (
    <section className="bg-white text-[#0a0a0a] py-24 px-8 md:px-20 relative overflow-hidden">
      {/* Padrão de fundo sutil com cor vermelha translúcida inclinada */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-red-600/5 -skew-x-12 transform translate-x-20"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Cabeçalho da seção com linha decorativa e título */}
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-[2px] bg-red-600"></div> {/* Linha vermelha decorativa */}
          <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-red-600">Nossa Essência</h2>
        </div>
        
        {/* Título principal da seção */}
        <h3 className="text-3xl md:text-5xl font-extrabold mb-10 leading-tight tracking-tight">
          Pioneirismo em <span className="text-red-600">Tecnologia</span> de Seguros desde 2004.
        </h3>
        
        {/* Grid de dois parágrafos descritivos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm md:text-base leading-relaxed text-gray-600 font-normal">
          <div className="space-y-6">
            <p>
              A Serra e Company almeja o aprimoramento contínuo, investindo maciçamente em tecnologia e infraestrutura. Nosso objetivo é oferecer aos nossos clientes a confiança absoluta necessária para a terceirização de trabalhos críticos.
            </p>
          </div>
          <div className="space-y-6">
            <p>
              Desenvolvemos um ecossistema digital que permite acesso em tempo real, 24 horas por dia. Através do nosso portal, clientes contam com transparência total em processos, pesquisas e cronogramas, garantindo controle total sobre cada operação.
            </p>
          </div>
        </div>

        {/* Seção de estatísticas em grid */}
        <div className="mt-16 grid grid-cols-3 md:grid-cols-5 gap-8">
          {/* Array de objetos com os dados das estatísticas */}
          {[
            { val: '20+', label: 'Anos de Mercado' },
            { val: '24h', label: 'Plantão Ativo' },
            { val: '100%', label: 'Tecnologia Própria' },
            { val: 'ISO 9001', label: 'Certificação' },
            { val: '', label: 'ISO 9001', isImage: true },
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left flex flex-col justify-center">
              {stat.isImage ? (
                <img src={isoImage} alt="ISO 9001" className="h-32 w-32 mx-auto md:mx-0 my-5" />
                
              ) : (
                <p className="text-2xl font-black text-[#0a0a0a]">{stat.val}</p>
              )}
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.isImage ? '' : stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
