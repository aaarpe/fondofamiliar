
import React, { useState } from 'react';
import { FundData } from '../types';
import { optimizeDescription } from '../services/geminiService';

import { Session } from '@supabase/supabase-js';
import { supabase } from '../supabaseClient';

interface CreateFundPageProps {
  fundData: FundData;
  onUpdateFund: (newData: Partial<FundData>) => void;
  onCancel: () => void;
  onLaunch: () => void;
  session: Session | null;
}

const CreateFundPage: React.FC<CreateFundPageProps> = ({ fundData, onUpdateFund, onCancel, onLaunch, session }) => {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);

  const handleGeminiOptimize = async () => {
    setIsOptimizing(true);
    const optimized = await optimizeDescription(fundData.description);
    onUpdateFund({ description: optimized });
    setIsOptimizing(false);
  };

  const handleLaunch = async () => {
    if (!session?.user) {
      alert('Debes iniciar sesión para crear un fondo.');
      return;
    }

    setIsLaunching(true);

    try {
      const { error } = await supabase.from('funds').insert([
        {
          creator_id: session.user.id,
          title: fundData.title,
          category: fundData.category || 'General',
          goal: fundData.goal,
          deadline: fundData.deadline,
          description: fundData.description,
          image_url: fundData.image,
          location: fundData.location,
          dress_code: fundData.dressCode
        }
      ]);

      if (error) throw error;

      alert('¡Fondo creado con éxito!');
      onLaunch();
    } catch (error: any) {
      console.error('Error creating fund:', error);
      alert('Error al crear el fondo: ' + error.message);
    } finally {
      setIsLaunching(false);
    }
  };

  const progressPercent = Math.round((fundData.raised / fundData.goal) * 100);

  return (
    <div className="flex min-h-screen bg-background-light">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-200 bg-white hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-icons-round text-xl">favorite</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-primary">CrowdFund</span>
        </div>
        <nav className="flex-1 px-4 space-y-1 mt-4">
          <SidebarLink icon="grid_view" label="Dashboard" />
          <SidebarLink icon="add_circle" label="Create Fund" active />
          <SidebarLink icon="account_balance_wallet" label="My Funds" />
          <SidebarLink icon="history" label="Contributions" />
        </nav>
        <div className="p-4 border-t border-slate-200">
          <SidebarLink icon="settings" label="Settings" />
          <div className="mt-4 flex items-center gap-3 px-4 py-3">
            <img className="w-8 h-8 rounded-full" src={fundData.creatorAvatar} alt="Profile" />
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate">{fundData.creatorName}</p>
              <p className="text-xs text-slate-500 truncate">Pro Account</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">
                <span>Home</span>
                <span className="material-icons-round text-xs">chevron_right</span>
                <span className="text-primary">New Fund</span>
              </div>
              <h1 className="text-2xl font-bold">Crear Nuevo Fondo</h1>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={onCancel} className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition-all" disabled={isLaunching}>Cancelar</button>
              <button
                onClick={handleLaunch}
                disabled={isLaunching}
                className="px-6 py-2 bg-primary text-white font-semibold rounded-lg shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {isLaunching ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Lanzando...
                  </>
                ) : (
                  'Lanzar Fondo'
                )}
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-6 py-8 w-full flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-8">
            <section className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
              <SectionTitle num="1" title="Detalles del Fondo" />
              <div className="space-y-6">
                <InputGroup label="Título del Evento">
                  <input
                    className="form-input w-full px-4 py-3 rounded-xl border-slate-200 focus:ring-primary"
                    value={fundData.title}
                    onChange={(e) => onUpdateFund({ title: e.target.value })}
                  />
                </InputGroup>

                <div className="grid grid-cols-2 gap-6">
                  <InputGroup label="Meta ($)">
                    <input
                      type="number"
                      className="form-input w-full px-4 py-3 rounded-xl border-slate-200 focus:ring-primary"
                      value={fundData.goal}
                      onChange={(e) => onUpdateFund({ goal: parseInt(e.target.value) || 0 })}
                    />
                  </InputGroup>
                  <InputGroup label="Fecha Límite">
                    <input
                      type="date"
                      className="form-input w-full px-4 py-3 rounded-xl border-slate-200 focus:ring-primary"
                      value={fundData.deadline}
                      onChange={(e) => onUpdateFund({ deadline: e.target.value })}
                    />
                  </InputGroup>
                </div>

                <div className="relative">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-bold text-slate-700">Descripción</label>
                    <button
                      onClick={handleGeminiOptimize}
                      disabled={isOptimizing}
                      className="flex items-center gap-1.5 text-xs font-bold text-primary hover:bg-primary/10 px-3 py-1.5 rounded-full transition-all disabled:opacity-50"
                    >
                      <span className="material-icons-round text-sm">{isOptimizing ? 'refresh' : 'auto_awesome'}</span>
                      {isOptimizing ? 'Optimizando...' : 'Optimizar con AI'}
                    </button>
                  </div>
                  <textarea
                    className="form-textarea w-full px-4 py-3 rounded-xl border-slate-200 focus:ring-primary h-32"
                    value={fundData.description}
                    onChange={(e) => onUpdateFund({ description: e.target.value })}
                  />
                </div>
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
              <SectionTitle num="2" title="Imagen de Portada" />
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-10 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors cursor-pointer group">
                <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-icons-round text-primary text-3xl">cloud_upload</span>
                </div>
                <p className="text-slate-700 font-semibold">Click para subir foto</p>
                <p className="text-sm text-slate-400 mt-1">PNG, JPG, o GIF (Recomendado: 1200x630)</p>
              </div>
            </section>
          </div>

          <div className="lg:w-96">
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Vista Previa</h3>
                <span className="flex items-center gap-1.5 text-emerald-500 text-xs font-bold">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  EN TIEMPO REAL
                </span>
              </div>

              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                <div className="h-48 bg-slate-100 relative">
                  <img className="w-full h-full object-cover" src={fundData.image} alt="Preview" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">{fundData.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <img className="w-6 h-6 rounded-full" src={fundData.creatorAvatar} alt="Creator" />
                    <span className="text-xs text-slate-500 font-medium">Fondo de {fundData.creatorName}</span>
                  </div>
                  <h4 className="text-xl font-bold mb-2">{fundData.title}</h4>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-6 leading-relaxed">{fundData.description}</p>

                  <div className="space-y-4">
                    <div className="flex justify-between text-sm font-bold">
                      <span className="text-primary">${fundData.raised.toLocaleString()} Raised</span>
                      <span className="text-slate-400">Meta: ${fundData.goal.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
                    </div>
                  </div>

                  <button className="w-full mt-6 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20">Contribuir</button>
                </div>
              </div>

              <div className="mt-6 p-4 bg-primary/5 border border-primary/10 rounded-xl">
                <div className="flex gap-3">
                  <span className="material-icons-round text-primary">lightbulb</span>
                  <div>
                    <p className="text-sm font-bold text-primary">Pro Tip</p>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">Los fondos con descripciones AI optimizadas recaudan un 40% más en promedio.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Fix: Use React.FC to properly handle component prop types
const SidebarLink: React.FC<{ icon: string; label: string; active?: boolean }> = ({ icon, label, active = false }) => (
  <a className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${active ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-primary/10 hover:text-primary'}`} href="#">
    <span className="material-icons-round">{icon}</span>
    <span className="font-medium">{label}</span>
  </a>
);

// Fix: Use React.FC to properly handle component prop types
const SectionTitle: React.FC<{ num: string; title: string }> = ({ num, title }) => (
  <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm italic">{num}</span>
    {title}
  </h2>
);

// Fix: Use React.FC and explicit children type to resolve "Property 'children' is missing" error when using component as a wrapper
const InputGroup: React.FC<{ label: string; children?: React.ReactNode }> = ({ label, children }) => (
  <div>
    <label className="block text-sm font-bold text-slate-700 mb-2">{label}</label>
    {children}
  </div>
);

export default CreateFundPage;
