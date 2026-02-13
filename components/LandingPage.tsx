
import React from 'react';

import { Session } from '@supabase/supabase-js';

interface LandingPageProps {
  onCreateStart: () => void;
  onExplore: () => void;
  onLogin: () => void;
  onRegister: () => void;
  session: Session | null;
}

const LandingPage: React.FC<LandingPageProps> = ({ onCreateStart, onExplore, onLogin, onRegister, session }) => {
  return (
    <div className="bg-background-light">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="material-icons-round text-white">volunteer_activism</span>
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-primary">Fondo<span className="text-slate-700">Familiar</span></span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a className="text-slate-600 hover:text-primary font-medium transition-colors" href="#">Cómo funciona</a>
              <button onClick={onExplore} className="text-slate-600 hover:text-primary font-medium transition-colors">Explorar eventos</button>
              <a className="text-slate-600 hover:text-primary font-medium transition-colors" href="#">Seguridad</a>
            </div>
            <div className="flex items-center space-x-4">
              {session ? (
                <div className="flex items-center gap-4">
                  <span className="text-slate-600 font-medium hidden md:block">Hola, {session.user.email?.split('@')[0]}</span>
                  <button onClick={onCreateStart} className="bg-primary text-white font-bold px-6 py-2.5 rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all">Crear Fondo</button>
                </div>
              ) : (
                <>
                  <button onClick={onLogin} className="text-slate-600 font-semibold px-4 py-2 hover:bg-primary/5 rounded-lg transition-all">Iniciar sesión</button>
                  <button onClick={onRegister} className="bg-primary text-white font-bold px-6 py-2.5 rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all">Registrarse</button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover brightness-50 md:brightness-75"
            src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1920&q=80"
            alt="Familia feliz celebrando"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 via-background-dark/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary mb-6">
              <span className="material-icons-round text-sm">stars</span>
              <span className="text-xs font-bold uppercase tracking-wider">La plataforma #1 en LATAM</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Celebra los momentos <span className="text-primary italic">que importan</span>, juntos.
            </h1>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-lg">
              Crea fondos colectivos para bodas, cumpleaños o baby showers de forma segura y sencilla. Une a tus seres queridos para cumplir un sueño compartido.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={onCreateStart} className="bg-primary text-white text-lg font-bold px-10 py-5 rounded-xl hover:scale-105 transition-transform shadow-xl shadow-primary/40 flex items-center justify-center gap-3">
                Crear mi primer fondo
                <span className="material-icons-round">arrow_forward</span>
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-lg font-bold px-10 py-5 rounded-xl hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                <span className="material-icons-round">play_circle</span>
                Ver video
              </button>
            </div>
            <div className="mt-12 flex items-center gap-4 text-slate-300">
              <div className="flex -space-x-3">
                <img className="w-10 h-10 rounded-full border-2 border-background-dark object-cover" src="https://i.pravatar.cc/100?u=1" alt="Avatar" />
                <img className="w-10 h-10 rounded-full border-2 border-background-dark object-cover" src="https://i.pravatar.cc/100?u=2" alt="Avatar" />
                <img className="w-10 h-10 rounded-full border-2 border-background-dark object-cover" src="https://i.pravatar.cc/100?u=3" alt="Avatar" />
                <div className="w-10 h-10 rounded-full border-2 border-background-dark bg-primary flex items-center justify-center text-[10px] font-bold">+10k</div>
              </div>
              <p className="text-sm">Más de 10,000 familias ya están celebrando juntas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <div className="bg-white py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60">
          <TrustItem icon="verified_user" label="Pagos Seguros" />
          <TrustItem icon="public" label="Alcance Global" />
          <TrustItem icon="sentiment_very_satisfied" label="Sin Comisiones Ocultas" />
          <TrustItem icon="support_agent" label="Soporte 24/7" />
        </div>
      </div>

      {/* How it Works */}
      <section className="py-24 bg-background-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">¿Cómo funciona FondoFamiliar?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">Hacemos que el proceso de recaudación sea tan alegre como la fiesta misma.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <Step icon="event" step="1" title="Crea tu evento" desc="Describe tu evento, sube una foto y establece una meta de recaudación en minutos." />
            <Step icon="share" step="2" title="Invita a amigos" desc="Comparte el enlace personalizado por WhatsApp o Redes Sociales para que todos aporten." />
            <Step icon="account_balance_wallet" step="3" title="Recibe el dinero" desc="Retira los fondos acumulados directamente a tu cuenta bancaria de forma inmediata." />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-primary rounded-3xl p-12 overflow-hidden shadow-2xl shadow-primary/30">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">¿Tienes una celebración próximamente?</h2>
                <p className="text-white/80 text-lg max-w-xl">No dejes que el presupuesto sea un impedimento. Empieza hoy mismo tu fondo familiar de forma gratuita.</p>
              </div>
              <button onClick={onCreateStart} className="whitespace-nowrap bg-white text-primary font-bold px-10 py-5 rounded-xl hover:bg-slate-100 transition-colors text-lg shadow-lg">
                Crear mi fondo ahora
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-primary/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-6 justify-center md:justify-start">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="material-icons-round text-white text-sm">volunteer_activism</span>
                </div>
                <span className="text-xl font-extrabold text-primary">Fondo<span className="text-slate-700">Familiar</span></span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">La forma más humana y sencilla de recaudar dinero para lo que realmente importa.</p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Plataforma</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a className="hover:text-primary transition-colors" href="#">Cómo funciona</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Precios</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Seguridad</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Compañía</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a className="hover:text-primary transition-colors" href="#">Sobre nosotros</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Blog</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Legal</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a className="hover:text-primary transition-colors" href="#">Términos</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Privacidad</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
            <p>© 2024 FondoFamiliar Inc. Todos los derechos reservados.</p>
            <div className="flex items-center gap-2">
              <span className="material-icons-round text-xs text-primary">language</span>
              <span>Español (Latinoamérica)</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const TrustItem = ({ icon, label }: { icon: string; label: string }) => (
  <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-default">
    <span className="material-icons-round text-3xl">{icon}</span>
    <span className="font-bold text-xl">{label}</span>
  </div>
);

const Step = ({ icon, step, title, desc }: { icon: string; step: string; title: string; desc: string }) => (
  <div className="group">
    <div className="bg-white p-10 rounded-3xl shadow-sm border border-primary/10 text-center hover:shadow-xl hover:shadow-primary/5 transition-all hover:-translate-y-2">
      <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
        <span className="material-icons-round text-3xl">{icon}</span>
      </div>
      <h3 className="text-xl font-bold mb-4">{step}. {title}</h3>
      <p className="text-slate-600">{desc}</p>
    </div>
  </div>
);

export default LandingPage;
