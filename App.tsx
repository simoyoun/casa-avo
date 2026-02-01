import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';

const PhilosophySection: React.FC = () => {
  return (
    <section id="about" className="py-32 md:py-60 bg-gold text-navy relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{backgroundImage: 'radial-gradient(var(--navy) 0.5px, transparent 0.5px)', backgroundSize: '40px 40px'}}></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 flex flex-col items-center relative z-10">
        <div className="w-px h-20 md:h-32 bg-gradient-to-b from-transparent via-navy/40 to-transparent mb-12 md:mb-16"></div>
        <h2 className="text-navy font-bold tracking-[0.4em] md:tracking-[0.6em] uppercase mb-8 md:mb-12 text-[10px] md:text-[11px] opacity-60">L'Ethos du Cabinet</h2>
        
        <p className="text-3xl sm:text-4xl md:text-[5.5rem] font-serif text-navy leading-[1.1] md:leading-[1.05] italic max-w-6xl text-center text-balance font-medium">
          "Le droit est une architecture de <span className="underline decoration-navy/20 underline-offset-8">vérité</span>, nous en sommes les bâtisseurs les plus <span className="text-white">déterminés</span>."
        </p>
        
        <div className="mt-16 md:mt-24 flex flex-col items-center">
           <span className="text-navy/80 font-serif text-xl md:text-2xl italic mb-2 md:mb-3">Maître Taha Mahmoud BELAHMAIDI</span>
           <span className="text-navy/40 text-[9px] md:text-[10px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-bold">Gardien de vos Intérêts</span>
        </div>
      </div>
    </section>
  );
};

const CTASection: React.FC = () => (
  <section className="py-32 md:py-60 bg-gold relative overflow-hidden group">
    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-[1.5s] ease-out"></div>
    <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
      <h3 className="text-navy font-bold tracking-[0.4em] md:tracking-[0.6em] uppercase mb-8 md:mb-12 text-[10px] md:text-[11px] opacity-60">Engagement Souverain</h3>
      <h4 className="text-4xl sm:text-5xl md:text-[8rem] font-serif font-bold text-navy mb-12 md:mb-20 leading-tight md:leading-none tracking-tighter">
        Une Vision <br />
        <span className="italic font-normal text-white">Sans Compromis.</span>
      </h4>
      <a 
        href="#contact" 
        className="inline-block w-full sm:w-auto px-12 md:px-24 py-6 md:py-8 border-2 border-navy text-navy font-bold rounded-full hover:bg-navy hover:text-gold transition-all duration-700 text-[10px] md:text-sm tracking-[0.4em] md:tracking-[0.6em] shadow-[0_30px_60px_rgba(12,29,48,0.1)]"
      >
        RÉSERVER UNE AUDIENCE
      </a>
    </div>
  </section>
);

const EliteFooter: React.FC = () => {
  const Logo = () => (
    <svg viewBox="0 0 100 120" className="h-12 w-auto md:h-20 mb-6">
      <path d="M10 20 H65 V28 H41 V100 H33 V28 H10 V20Z" fill="#c49e5a" />
      <path d="M48 30 L58 48 L68 30 V70 H62 V42 L58 52 L54 42 V70 H48 V30Z" fill="#c49e5a" />
      <path d="M48 75 H62 C68 75 70 78 70 82 C70 86 68 89 62 89 H48 V75Z M48 91 H62 C68 91 71 94 71 99 C71 104 68 107 62 107 H48 V91Z" fill="#c49e5a" />
      <text x="32" y="118" fontFamily="Inter" fontSize="7" fontWeight="bold" letterSpacing="3" fill="#c49e5a">AVOCAT</text>
    </svg>
  );

  return (
    <footer className="bg-navy pt-24 md:pt-48 pb-12 md:pb-24 text-white border-t border-gold/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-24 mb-16 md:mb-32">
          <div className="max-w-2xl">
            <div className="flex items-center gap-6 mb-8 md:mb-12">
              <Logo />
              <div className="flex flex-col leading-[0.9]">
                <span className="text-lg md:text-2xl font-serif font-bold tracking-[0.2em] text-white/80 uppercase">
                  Taha Mahmoud
                </span>
                <span className="text-3xl md:text-5xl font-serif font-bold text-gold italic uppercase tracking-tighter">
                  BELAHMAIDI
                </span>
              </div>
            </div>
            <div className="space-y-4 md:space-y-6 text-slate-400 text-lg md:text-xl font-light italic">
              <p className="flex items-center gap-4">
                <span className="text-gold opacity-50 text-[10px] uppercase tracking-widest font-bold font-sans not-italic">Adresse:</span>
                Gauthier Business District, Casablanca, Maroc
              </p>
              <p className="flex items-center gap-4">
                <span className="text-gold opacity-50 text-[10px] uppercase tracking-widest font-bold font-sans not-italic">Email:</span>
                contact@cabinetbelahmaidi.law
              </p>
              <p className="flex items-center gap-4">
                <span className="text-gold opacity-50 text-[10px] uppercase tracking-widest font-bold font-sans not-italic">Téléphone:</span>
                +212 5 22 12 34 56
              </p>
            </div>
          </div>
        </div>
        
        <div className="pt-12 md:pt-20 border-t border-gold/10 flex flex-col sm:flex-row justify-between items-center gap-8 md:gap-12 text-[9px] md:text-[10px] text-slate-600 uppercase tracking-[0.4em] md:tracking-[0.6em] font-bold text-center sm:text-left">
          <div>© {new Date().getFullYear()} Cabinet d'avocats BELAHMAIDI. Casablanca.</div>
          <div className="flex gap-16 items-center">
             <span className="text-gold/20 italic font-serif text-xl md:text-2xl lowercase tracking-normal">excellence. prestige. intégrité.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-gold/30 selection:text-navy">
      <Navbar />
      <main>
        <Hero />
        
        <PhilosophySection />
        
        <Services />

        <CTASection />

        <Contact />
      </main>

      <EliteFooter />
    </div>
  );
};

export default App;