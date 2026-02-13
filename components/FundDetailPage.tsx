
import React from 'react';
import { FundData, Message } from '../types';

interface FundDetailPageProps {
  fundData: FundData;
  onBack: () => void;
}

const MESSAGES: Message[] = [
  { id: '1', author: 'Ricardo Palma', avatar: 'RP', content: '¡Muchas felicidades a los dos! Que esta nueva etapa esté llena de viajes y momentos inolvidables. ¡Los queremos mucho!', timestamp: 'Hace 2 horas', amount: 150 },
  { id: '2', author: 'Maria Villalobos', avatar: 'MV', content: '¡Que vivan los novios! Un pequeño aporte para esa cena romántica.', timestamp: 'Hace 5 horas', amount: 50 },
  { id: '3', author: 'Juan Luis Guerra', avatar: 'JL', content: 'Bendiciones en este camino. Nos vemos en la fiesta para celebrar en grande.', timestamp: 'Hace 1 día', amount: 200 },
];

const FundDetailPage: React.FC<FundDetailPageProps> = ({ fundData, onBack }) => {
  const progressPercent = Math.round((fundData.raised / fundData.goal) * 100);

  return (
    <div className="bg-background-light min-h-screen">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={onBack}>
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
              <span className="material-icons-round">favorite</span>
            </div>
            <span className="text-xl font-extrabold text-primary uppercase">EventFund</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/10 rounded-lg transition-colors">
              <span className="material-icons-round text-lg">share</span>
              Compartir
            </button>
            <button className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
              Aportar Ahora
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero */}
        <div className="relative w-full h-[450px] rounded-3xl overflow-hidden mb-12 shadow-2xl">
          <img className="w-full h-full object-cover" src={fundData.image} alt="Hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-white text-sm font-semibold border border-white/30">
                {fundData.category}
              </span>
              <span className="text-white/80 text-sm">• {fundData.deadline}</span>
            </div>
            <h1 className="text-5xl font-extrabold text-white mb-4">{fundData.title}</h1>
            <p className="text-white/80 text-lg max-w-2xl font-light leading-relaxed">{fundData.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white rounded-3xl p-8 shadow-sm border border-primary/5">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h2 className="text-4xl font-extrabold mb-1">${fundData.raised.toLocaleString()}</h2>
                  <p className="text-slate-500 text-sm">recaudados de una meta de <span className="font-bold">${fundData.goal.toLocaleString()}</span></p>
                </div>
                <div className="text-right">
                  <span className="text-5xl font-black text-primary">{progressPercent}%</span>
                </div>
              </div>
              <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden mb-8">
                <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
              </div>
              <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-8">
                <Stat label="Aportantes" value="48 personas" />
                <Stat label="Días Restantes" value="24 días" />
                <Stat label="Impacto" value="Luna de Miel" />
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold">Opciones de Regalo</h3>
                <button className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
                  Ver todo <span className="material-icons-round text-sm">arrow_forward</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <GiftCard icon="restaurant" price={50} title="Cena Romántica" desc="Ayúdanos a disfrutar de nuestra primera cena como esposos." />
                <GiftCard icon="flight_takeoff" price={150} title="Tickets de Avión" desc="Aporte para nuestros pasajes a la costa Amalfitana." />
                <GiftCard icon="hotel" price={100} title="Noche de Hotel" desc="Una noche mágica frente al mar Mediterráneo." />
                <div className="group bg-primary p-6 rounded-3xl shadow-xl shadow-primary/20 hover:scale-105 transition-all cursor-pointer text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                    <span className="material-icons-round">payments</span>
                  </div>
                  <h4 className="font-bold mb-1 text-lg">Aporte Libre</h4>
                  <p className="text-sm text-white/80">Tú eliges el monto con el que deseas contribuir.</p>
                </div>
              </div>
            </section>

            <section className="bg-slate-100 rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">Detalles del Evento</h3>
                <p className="text-slate-600 mb-4">La recepción se llevará a cabo el día {fundData.deadline} a las 18:00 hrs.</p>
                <div className="space-y-3">
                  <DetailItem icon="location_on" text={fundData.location} />
                  <DetailItem icon="check_circle" text={`Código de Vestimenta: ${fundData.dressCode}`} />
                </div>
              </div>
              <div className="w-full md:w-64 h-48 rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-slate-200">
                <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=400&q=80" alt="Map" />
              </div>
            </section>
          </div>

          {/* Wall of Love */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl shadow-sm border border-primary/5 flex flex-col h-[750px]">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-icons-round text-primary">auto_awesome</span>
                  <h3 className="font-bold text-lg">Muro de Amor</h3>
                </div>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">48 Mensajes</span>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                {MESSAGES.map((msg) => (
                  <MessageCard key={msg.id} msg={msg} />
                ))}
              </div>
              <div className="p-6 border-t border-slate-100">
                <button className="w-full bg-slate-50 border-2 border-dashed border-slate-200 py-3 rounded-xl text-slate-500 font-bold text-sm hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
                  <span className="material-icons-round text-lg">edit_note</span>
                  Dejar un mensaje
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Fix: Use React.FC for consistent prop handling and internal React prop compatibility
const Stat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="text-center">
    <p className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1">{label}</p>
    <p className="text-xl font-bold">{value}</p>
  </div>
);

// Fix: Use React.FC for consistent prop handling
const GiftCard: React.FC<{ icon: string; price: number; title: string; desc: string }> = ({ icon, price, title, desc }) => (
  <div className="group bg-white border border-slate-200 p-6 rounded-3xl hover:border-primary transition-all cursor-pointer">
    <div className="flex items-start justify-between mb-4">
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
        <span className="material-icons-round">{icon}</span>
      </div>
      <span className="text-xl font-bold">${price}</span>
    </div>
    <h4 className="font-bold mb-1">{title}</h4>
    <p className="text-sm text-slate-500">{desc}</p>
  </div>
);

// Fix: Use React.FC to resolve "Property 'key' does not exist on type '{ msg: Message; }'" error by providing correct component typing
const MessageCard: React.FC<{ msg: Message }> = ({ msg }) => (
  <div className="bg-slate-50 p-4 rounded-2xl border-l-4 border-primary">
    <div className="flex items-center gap-3 mb-2">
      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">{msg.avatar}</div>
      <div>
        <p className="text-sm font-bold">{msg.author}</p>
        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">{msg.timestamp} • Aportó ${msg.amount}</p>
      </div>
    </div>
    <p className="text-sm text-slate-600 leading-relaxed italic">"{msg.content}"</p>
  </div>
);

// Fix: Use React.FC for consistent prop handling
const DetailItem: React.FC<{ icon: string; text: string }> = ({ icon, text }) => (
  <div className="flex items-center gap-3 text-sm">
    <span className="material-icons-round text-primary">{icon}</span>
    <span>{text}</span>
  </div>
);

export default FundDetailPage;
