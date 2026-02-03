
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

/**
 * ContactPage - Exemplo de uma "Segunda Página"
 * Esta página é renderizada quando o estado 'currentView' no App.tsx muda para 'contato'.
 */
const ContactPage: React.FC = () => {
  return (
    <section className="pt-40 pb-24 px-8 md:px-20 bg-white text-black min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-[2px] bg-red-600"></div>
          <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-red-600">Fale Conosco</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Informações de Contato */}
          <div>
            <h1 className="text-5xl font-black mb-8 leading-tight italic">
              Estamos prontos para <span className="text-red-600 underline">atender você</span>.
            </h1>
            <p className="text-gray-500 mb-12 text-lg">
              Utilize os canais abaixo para dúvidas técnicas, solicitações de serviços ou suporte emergencial 24h.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-red-50 flex items-center justify-center rounded-full text-red-600">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Central 24h</p>
                  <p className="text-xl font-bold">0800 770 6607</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-red-50 flex items-center justify-center rounded-full text-red-600">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">E-mail Corporativo</p>
                  <p className="text-xl font-bold underline">serra@serraecompany.com.br</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário */}
          <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 shadow-sm">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Nome</label>
                  <input type="text" className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all" placeholder="Seu nome completo" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">E-mail</label>
                  <input type="email" className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all" placeholder="exemplo@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Mensagem</label>
                <textarea rows={5} className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-all" placeholder="Como podemos ajudar?"></textarea>
              </div>
              <button className="w-full bg-black hover:bg-red-600 text-white py-5 rounded-xl font-bold tracking-[0.2em] transition-all flex items-center justify-center gap-3">
                ENVIAR MENSAGEM <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
