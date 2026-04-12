
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useInView } from 'framer-motion';
import { Mic2, BadgeCheck, Users, Trophy, Settings, Handshake, X, Check, Rocket, GraduationCap, MousePointerClick, Lightbulb, UserRoundCheck } from 'lucide-react';
import { SPEAKERS, THEMATIC_LINES, TIMELINE } from './constants';
import { Speaker } from './types';

// Scroll reveal animation component
interface RevealOnScrollProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  className?: string;
  key?: React.Key;
}
const RevealOnScroll = ({ children, direction = 'up', delay = 0, className = '' }: RevealOnScrollProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const directions = {
    up: { y: 60, x: 0 },
    down: { y: -60, x: 0 },
    left: { x: -60, y: 0 },
    right: { x: 60, y: 0 }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ ...directions[direction], opacity: 0 }}
      animate={isInView ? { x: 0, y: 0, opacity: 1 } : { ...directions[direction], opacity: 0 }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// USS Brand Colors:
// Primary:  #0A2463 (USS Deep Navy Blue)
// Secondary: #E63946 (USS Red / alternate: #D62828)
// Accent / Gold: #C5A059
// Cyan accent: #00B4D8
// Light bg: #F8FAFC
// Dark surface: #0D1B2A

// ─────────────────────────────────────────────
// REGISTRATION MODAL
// ─────────────────────────────────────────────
const RegistrationModal = ({ isOpen, onClose, type, onSwitchType }: { isOpen: boolean, onClose: () => void, type: 'uss' | 'general' | null, onSwitchType?: (type: 'uss' | 'general') => void }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    institution: '',
    location: ''
  });

  if (!isOpen) return null;

  const isUssEmail = (email: string) => email.trim().toLowerCase().endsWith('uss.cl');

  const handleEmailChange = (email: string) => {
    setFormData({ ...formData, email });
    if (type === 'uss' && email.includes('@') && !isUssEmail(email)) {
      setEmailError('Este correo no pertenece a la comunidad USS. ¿Deseas inscribirte como público externo?');
    } else {
      setEmailError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Block USS registration with non-USS email
    if (type === 'uss' && !isUssEmail(formData.email)) {
      setEmailError('Debes usar un correo institucional USS (ej: nombre@uss.cl o nombre@correo.uss.cl)');
      return;
    }

    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-lg bg-[#0D1B2A] border border-white/10 rounded-2xl p-8 shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white">
          <X size={24} />
        </button>

        {step === 'form' ? (
          <>
            <h3 className="text-2xl font-semibold text-white mb-2">
              {type === 'uss' ? 'Inscripción Comunidad USS' : 'Inscripción Público General'}
            </h3>
            <p className="text-white/60 mb-6">
              {type === 'uss' ? 'Ingresa con tu correo institucional' : 'Únete al Congreso'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-white/80 text-sm mb-1">Nombre completo</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:border-[#C5A059] focus:outline-none"
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-white/80 text-sm mb-1">Correo electrónico</label>
                <input
                  type="email"
                  required
                  className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none ${emailError ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-[#C5A059]'}`}
                  placeholder={type === 'uss' ? 'nombre@uss.cl' : 'tu@email.com'}
                  value={formData.email}
                  onChange={e => handleEmailChange(e.target.value)}
                />
                {emailError && (
                  <div className="mt-2">
                    <p className="text-red-400 text-sm mb-2">{emailError}</p>
                    {type === 'uss' && onSwitchType && (
                      <button
                        type="button"
                        onClick={() => onSwitchType('general')}
                        className="text-[#00B4D8] text-sm hover:underline"
                      >
                        → Inscribirse como público externo
                      </button>
                    )}
                  </div>
                )}
              </div>
              <div>
                <label className="block text-white/80 text-sm mb-1">Institución</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:border-[#C5A059] focus:outline-none"
                  placeholder="Universidad u organización"
                  value={formData.institution}
                  onChange={e => setFormData({ ...formData, institution: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-white/80 text-sm mb-1">Ciudad / País</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:border-[#C5A059] focus:outline-none"
                  placeholder="Santiago, Chile"
                  value={formData.location}
                  onChange={e => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#C5A059] hover:bg-[#B08D4A] text-[#0D1B2A] font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
              >
                {loading ? 'Inscribiendo...' : 'Inscribirse'}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check size={32} className="text-green-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-2">¡Inscripción exitosa!</h3>
            <p className="text-white/60 mb-6">Recibirás un correo de confirmación pronto.</p>
            <button
              onClick={onClose}
              className="bg-[#C5A059] hover:bg-[#B08D4A] text-[#0D1B2A] font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Cerrar
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

// ─────────────────────────────────────────────
// SPEAKER MODAL
// ─────────────────────────────────────────────
const SpeakerModal = ({ speaker, onClose }: { speaker: Speaker, onClose: () => void }) => {
  if (!speaker) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl bg-[#0D1B2A] border border-white/10 rounded-2xl p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white">
          <X size={24} />
        </button>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-40 h-40 shrink-0 rounded-xl overflow-hidden border-2 border-[#C5A059]">
            <img
              src={speaker.image}
              alt={speaker.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-white mb-1">{speaker.name}</h3>
            <p className="text-[#00B4D8] font-medium mb-4">{speaker.role}</p>
            {speaker.bio ? (
              <p className="text-white/80 leading-relaxed">{speaker.bio}</p>
            ) : (
              <p className="text-white/40 italic">Biografía no disponible</p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// ─────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────
const Navbar = ({ onOpenModal }: { onOpenModal: (type: 'uss' | 'general') => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const menuItems = [
    { name: 'Dirigido a', id: 'publico' },
    { name: 'Desafío', id: 'desafio' },
    { name: 'Temáticas', id: 'tematicas' },
    { name: 'Actividades', id: 'actividades' },
    { name: 'Speakers', id: 'speakers' },
    { name: 'Registro', id: 'registro' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      let current = "";
      for (const item of menuItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            current = item.id;
            break;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-400 ${isScrolled
      ? 'bg-[#0A2463] shadow-md py-3 border-b border-white/10'
      : 'bg-[#0A2463]/90 backdrop-blur-md shadow-sm py-4'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="https://cdn.uss.cl/content/uploads/2025/10/22175619/USShorizontal-tagline-ilumina-blanco.svg" alt="USS Logo" className="h-9 md:h-11" />
            <div className="w-px h-8 bg-white/30 hidden md:block"></div>
            <span className="hidden md:block text-white font-bold text-sm tracking-tight leading-tight">
              Congreso<br />
              Fronteras en <span className="text-[#C5A059]">Innovación</span><br />
              <span className="text-white/70 font-medium">2026</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`px-4 py-2 rounded-md justify-center text-sm font-semibold transition-all flex items-center gap-1 ${activeSection === item.id
                  ? 'bg-[#3b82f6] text-white shadow-sm'
                  : 'text-white hover:text-white hover:bg-white/10'
                  }`}
              >
                {activeSection === item.id && <span className="w-1.5 h-1.5 rounded-full bg-white mr-1 animate-pulse" />}
                {item.name}
              </a>
            ))}
            <button
              onClick={() => onOpenModal('uss')}
              className="ml-4 bg-[#C5A059] text-white px-5 py-2 rounded-md font-bold text-sm hover:bg-[#b4904a] transition-all shadow-md shadow-[#C5A059]/20 uppercase tracking-wide"
            >
              Inscribirse
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white p-2 hover:bg-white/10 rounded-md">
            <span className="material-symbols-outlined text-3xl">{isMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-[#0A2463] border-t border-white/10 shadow-xl transition-all duration-300 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
        <div className="px-4 py-6 flex flex-col gap-2">
          {menuItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`px-4 py-3 rounded-md text-base font-bold transition-colors ${activeSection === item.id
                ? 'bg-[#3b82f6] text-white'
                : 'text-slate-700 hover:bg-slate-50'
                }`}
            >
              {item.name}
            </a>
          ))}
          <button
            onClick={() => { setIsMenuOpen(false); onOpenModal('uss'); }}
            className="w-full max-w-xs bg-[#C5A059] text-[#0A2463] py-4 rounded-xl font-black text-lg uppercase tracking-widest"
          >
            INSCRIBIRSE
          </button>
        </div>
      </div>
    </nav>
  );
};

// ─────────────────────────────────────────────
// COUNTDOWN
// ─────────────────────────────────────────────
const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-10-22T09:00:00').getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      if (distance < 0) { clearInterval(timer); return; }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="grid grid-cols-4 gap-3 max-w-sm">
      {[
        { label: 'Días', value: timeLeft.days },
        { label: 'Horas', value: timeLeft.hours },
        { label: 'Min', value: timeLeft.minutes },
        { label: 'Seg', value: timeLeft.seconds }
      ].map((item, idx) => (
        <div key={idx} className="flex flex-col items-center gap-2">
          <div className="w-full aspect-square bg-transparent/80 border border-[#C5A059]/30 rounded-2xl flex items-center justify-center shadow-xl">
            <span className="text-2xl md:text-3xl font-black text-[#C5A059] tabular-nums">{item.value.toString().padStart(2, '0')}</span>
          </div>
          <span className="text-base uppercase font-bold tracking-widest text-slate-400">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

// ─────────────────────────────────────────────
// CHIP BG COMPONENTS
// ─────────────────────────────────────────────
const BinaryGrid = () => {
  const rows = 10, cols = 14;
  const [bits, setBits] = useState(Array.from({ length: rows * cols }, () => Math.round(Math.random())));
  useEffect(() => {
    const interval = setInterval(() => {
      setBits(prev => prev.map(bit => Math.random() > 0.95 ? 1 - bit : bit));
    }, 100);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="grid gap-1 opacity-60 font-mono text-[7px] text-cyan-400 select-none leading-none"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {bits.map((bit, i) => (
        <span key={i} className={bit === 1 ? 'text-cyan-200 drop-shadow-[0_0_2px_rgba(34,211,238,0.8)]' : 'opacity-30'}>{bit}</span>
      ))}
    </div>
  );
};

const CircuitTrace = ({ d, delay = 0 }: { d: string; delay?: number; key?: React.Key }) => (
  <g>
    <path d={d} fill="none" stroke="rgba(34,211,238,0.15)" strokeWidth="1.5" strokeLinecap="round" />
    <motion.path
      d={d} fill="none" stroke="rgba(34,211,238,1)" strokeWidth="2.5" strokeLinecap="round"
      initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
      animate={{ pathLength: [0, 0.4, 0], pathOffset: [0, 1.2, 1.5], opacity: [0, 1, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{ filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.9))' }}
    />
    <motion.circle
      cx={d.split(' ').slice(-2)[0]} cy={d.split(' ').slice(-1)[0]}
      r="3" fill="#22d3ee"
      initial={{ scale: 0, opacity: 0 }} animate={{ scale: [0, 1.8, 1], opacity: [0, 1, 0.3] }}
      transition={{ duration: 1.5, delay: delay + 2.5, repeat: Infinity, repeatDelay: 2 }}
      style={{ filter: 'drop-shadow(0 0 6px rgba(34,211,238,0.8))' }}
    />
  </g>
);

const ChipBg = () => {
  const traces = [
    'M 360 250 L 360 150 L 250 100 L 150 100',
    'M 380 250 L 380 120 L 300 80',
    'M 340 250 L 340 180 L 200 180 L 150 230',
    'M 440 250 L 440 150 L 550 100 L 650 100',
    'M 420 250 L 420 120 L 500 80',
    'M 460 250 L 460 180 L 600 180 L 650 230',
    'M 360 350 L 360 450 L 250 500 L 150 500',
    'M 380 350 L 380 480 L 300 520',
    'M 340 350 L 340 420 L 200 420 L 150 370',
    'M 440 350 L 440 450 L 550 500 L 650 500',
    'M 420 350 L 420 480 L 500 520',
    'M 460 350 L 460 420 L 600 420 L 650 370',
  ];
  const pins4 = [1, 2, 3, 4];
  return (
    <div className="absolute inset-0 flex items-center justify-end pointer-events-none" style={{ paddingRight: '5%' }}>
      {/* Ambient glow */}
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[160px]" />
      <div className="absolute right-[15%] top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-900/20 rounded-full blur-[120px]" />

      <div className="relative flex items-center justify-center" style={{ width: '520px', height: '520px' }}>

        {/* Futuristic Rotating Rings */}
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 rounded-full border border-cyan-500/10 border-dashed" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} className="absolute inset-4 rounded-full border border-indigo-500/20 opacity-50" style={{ borderTopWidth: '4px', borderRightWidth: '4px' }} />

        {/* SVG traces */}
        <svg viewBox="0 0 800 600" className="absolute inset-0 w-full h-full">
          <defs>
            <radialGradient id="cglow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(34,211,238,0.2)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <circle cx="400" cy="300" r="180" fill="url(#cglow)" />
          {traces.map((d, i) => <CircuitTrace key={i} d={d} delay={i * 0.25} />)}
        </svg>

        {/* Chip body */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'circOut' }}
          className="relative z-10"
        >
          {/* Main Glassmorphism Chip */}
          <div className="relative w-56 h-56 bg-[#010510]/80 backdrop-blur-xl rounded-3xl border border-cyan-500/30 flex items-center justify-center overflow-hidden"
            style={{ boxShadow: '0 0 100px rgba(34,211,238,0.15), inset 0 0 30px rgba(34,211,238,0.1), inset 0 2px 5px rgba(255,255,255,0.05)' }}>

            {/* Inner layered frame */}
            <div className="absolute inset-[10px] border border-cyan-500/20 rounded-2xl pointer-events-none mix-blend-overlay" />
            <div className="absolute inset-[14px] bg-[#030712] rounded-xl overflow-hidden shadow-inner flex flex-col items-center justify-center relative">

              <BinaryGrid />

              {/* Glass Glare Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/10 via-transparent to-pink-500/5 pointer-events-none mix-blend-screen" />
              <div className="absolute -inset-x-2 top-0 h-10 bg-gradient-to-b from-white/5 to-transparent skew-y-12 pointer-events-none" />

              {/* Scanning light (Laser line instead of wide box) */}
              <motion.div
                animate={{ top: ['-20%', '120%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-8 bg-gradient-to-b from-transparent via-cyan-400/40 to-cyan-200/80 pointer-events-none border-b border-cyan-300 shadow-[0_4px_15px_rgba(34,211,238,0.5)]"
              />
            </div>

          </div>

          {/* Copper/Gold Metallic Pins */}
          <div className="absolute -inset-6 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 flex gap-5">
              {pins4.map(p => <div key={p} className="w-2.5 h-6 rounded-t-sm" style={{ background: 'linear-gradient(to bottom, #fde047, #b45309)', boxShadow: '0 0 10px rgba(251,191,36,0.4)', borderTop: '1px solid #fef08a' }} />)}
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-5">
              {pins4.map(p => <div key={p} className="w-2.5 h-6 rounded-b-sm" style={{ background: 'linear-gradient(to top, #fde047, #b45309)', boxShadow: '0 0 10px rgba(251,191,36,0.4)', borderBottom: '1px solid #fef08a' }} />)}
            </div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col gap-5">
              {pins4.map(p => <div key={p} className="w-6 h-2.5 rounded-l-sm" style={{ background: 'linear-gradient(to right, #fde047, #b45309)', boxShadow: '0 0 10px rgba(251,191,36,0.4)', borderLeft: '1px solid #fef08a' }} />)}
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-5">
              {pins4.map(p => <div key={p} className="w-6 h-2.5 rounded-r-sm" style={{ background: 'linear-gradient(to left, #fde047, #b45309)', boxShadow: '0 0 10px rgba(251,191,36,0.4)', borderRight: '1px solid #fef08a' }} />)}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// HERO — con Parallax principal
// ─────────────────────────────────────────────
const Hero = ({ onOpenModal }: { onOpenModal: (type: 'uss' | 'general') => void }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center bg-transparent overflow-hidden">

      {/* Línea decorativa USS */}
      <div className="absolute top-0 left-0 right-0 h-1 z-30 uss-gradient-bar"></div>


      {/* Contenido con parallax suave */}
      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-20">
        <div className="max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: 'easeOut' }}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 backdrop-blur-sm text-[#C5A059] font-bold text-xs tracking-[0.2em] uppercase mb-10">
              <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full animate-pulse"></span>
              Primera Edición
            </div>

            {/* Título */}
            <div className="mb-10">
              <p className="text-lg md:text-xl text-white/70 font-medium mb-2">Congreso Internacional</p>
              <img
                src="https://res.cloudinary.com/dfvfy8tqk/image/upload/v1774487408/logo-fronteras-blanco_g3eogf.svg"
                alt="Fronteras en Innovación"
                className="h-28 md:h-40 lg:h-48 w-auto"
              />
            </div>

            {/* Facultad — card con barra cyan */}
            <div className="bg-[#1e293b]/60 backdrop-blur-md rounded-xl p-5 lg:py-5 lg:px-7 flex items-start w-full max-w-xl shadow-lg mb-10">
              <div className="w-[3px] self-stretch min-h-[50px] bg-[#00B4D8] mr-4 lg:mr-5 rounded-full"></div>
              <div className="flex flex-col gap-1">
                <p className="text-lg md:text-xl text-white font-medium leading-tight">
                  Facultad de Ciencias de la Rehabilitación y Calidad de Vida
                </p>
                <p className="text-lg md:text-xl text-white/60 font-medium leading-tight">
                  Universidad San Sebastián
                </p>
              </div>
            </div>

            {/* Fecha */}
            <div className="mb-12">
              <div className="inline-flex items-center gap-3 text-[#00B4D8] font-semibold text-lg md:text-xl border border-[#00B4D8]/20 bg-[#00B4D8]/10 px-5 py-2.5 rounded-xl backdrop-blur-sm">
                <span className="material-symbols-outlined text-xl">calendar_month</span>
                22–23 de Octubre 2026 &nbsp;·&nbsp; Santiago, Chile
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap gap-4 items-center">
                {/* Botón metallic glow */}
                <button
                  onClick={() => onOpenModal('uss')}
                  className="relative group px-12 py-5 rounded-xl font-black text-xl uppercase tracking-widest overflow-hidden transition-all duration-300 hover:scale-105"
                  style={{ color: '#0A2463' }}
                >
                  <span className="absolute inset-0 rounded-xl"
                    style={{
                      background: 'linear-gradient(135deg, #C5A059 0%, #ffe49a 40%, #C5A059 70%, #d4a832 100%)',
                      backgroundSize: '200% auto',
                      animation: 'shimmerGold 3s linear infinite'
                    }}
                  ></span>
                  <span className="absolute -inset-1 rounded-xl opacity-40 blur-md group-hover:opacity-70 transition-opacity"
                    style={{ background: 'linear-gradient(135deg, #C5A059, #ffe49a, #C5A059)' }}
                  ></span>
                  <span className="relative z-10">INSCRIBIRSE AQUÍ</span>
                </button>
              </div>
              <p className="text-slate-400 font-semibold text-base">
                <span className="text-white">Entrada General: $60.000</span>
                <span className="mx-3 opacity-30">|</span>
                <span className="text-[#00B4D8]">Comunidad USS: $30.000</span>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        style={{ opacity: textOpacity }}
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#C5A059]/60"></div>
        <span className="text-[#C5A059] text-xs uppercase font-bold tracking-widest opacity-60">Scroll</span>
      </motion.div>
    </section >
  );
};

// ─────────────────────────────────────────────
// EVENT COUNTDOWN SECTION
// ─────────────────────────────────────────────
const EventCountdownSection = () => (
  <section className="py-14 bg-[#0A2463]/60 backdrop-blur-sm border-y border-white/5 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

        {/* Left Side: Countdown + Address */}
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 flex-1">
          <div className="w-full md:w-auto">
            <Countdown />
          </div>
          <div className="w-px h-28 bg-white/10 hidden md:block flex-shrink-0"></div>
          <div className="flex flex-col gap-3 min-w-[280px]">
            <div className="flex items-center gap-2 text-[#C5A059]">
              <span className="material-symbols-outlined text-xl">location_on</span>
              <span className="font-semibold tracking-widest uppercase text-sm">Sede del Evento</span>
            </div>
            <div className="text-white">
              <p className="font-semibold text-xl leading-tight text-white mb-1">
                Universidad San Sebastián <br />
                <span className="text-[#00B4D8] font-bold text-lg">Sede Bellavista</span>
              </p>
              <p className="text-slate-300 text-sm mt-2 font-medium bg-white/5 py-1.5 px-3 rounded-full border border-white/10 inline-block backdrop-blur-sm">
                Bellavista 7, Recoleta, Región Metropolitana
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Video Loop */}
        <div className="w-full lg:w-[450px] aspect-video rounded-2xl overflow-hidden border-2 border-white/10 shadow-[0_0_30px_rgba(0,180,216,0.15)] flex-shrink-0 relative group">
          <iframe
            src="https://player.cloudinary.com/embed/?cloud_name=dfvfy8tqk&public_id=Conreso_xk6tet&fluid=true&controls=false&autoplay=true&loop=true&muted=true"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            frameBorder="0"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          ></iframe>
        </div>

      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// AUDIENCE — con Parallax en imágenes
// ─────────────────────────────────────────────
const Audience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY1 = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const imgY2 = useTransform(scrollYProgress, [0, 1], ['5%', '-5%']);
  const imgY3 = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  const images = [
    { label: 'Innovación tecnológica', img: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772912154/Gemini_Generated_Image_yrlwepyrlwepyrlw_xs0mot.png', y: imgY1 },
    { label: 'Innovación social', img: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772809180/Gemini_Generated_Image_a9fpbta9fpbta9fp_ln5jwv.png', y: imgY2 },
    { label: 'Impacto territorial', img: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772915609/torrres-del-paine-5_tqnu0m.png', y: imgY3 },
    { label: 'Interdisciplina', img: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775930153/Esta_imagen_muestra_202604111355_igem6c.jpg', y: imgY1 }
  ];

  return (
    <section ref={ref} id="publico" className="py-24 md:py-32 bg-[#0A2463]/80 backdrop-blur-md text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-2">
            <RevealOnScroll direction="left">
              <div className="inline-flex items-center gap-2 text-[#C5A059] mb-5">
                <div className="w-8 h-px bg-[#C5A059]"></div>
                <span className="text-sm font-semibold uppercase tracking-widest">Audiencia</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-semibold mb-10 tracking-tight leading-tight">
                ¿A quién va<br />
                <span className="text-[#C5A059]">dirigido?</span>
              </h2>
            </RevealOnScroll>
            <RevealOnScroll direction="left" delay={0.1}>
              <div className="space-y-7">
                <div>
                  <h3 className="text-white font-bold text-base uppercase tracking-wider mb-1">Académicos de la Facultad</h3>
                  <p className="text-white/60 text-base leading-relaxed">Kinesiólogos/as · Terapeutas Ocupacionales · Fonoaudiólogos/as · Nutricionistas · Licenciados en Ciencias de la Actividad Física</p>
                </div>
                <div>
                  <h3 className="text-white font-bold text-base uppercase tracking-wider mb-1">Profesionales de Salud</h3>
                  <p className="text-white/60 text-base leading-relaxed">Médicos/as · Enfermeros/as · Profesionales de la salud interesados en rehabilitación integral</p>
                </div>
                <div>
                  <h3 className="text-white font-bold text-base uppercase tracking-wider mb-1">Innovación, Diseño y Tecnología</h3>
                  <p className="text-white/60 text-base leading-relaxed">Ingenieros/as · Arquitectos/as</p>
                </div>
                <div>
                  <h3 className="text-white font-bold text-base uppercase tracking-wider mb-1">Academia y Emprendimiento</h3>
                  <p className="text-white/60 text-base leading-relaxed">Investigadores · Docentes · Startups del mundo salud-tech</p>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Imágenes 2x2 */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-5">
            {images.map((item, idx) => (
              <RevealOnScroll key={idx} direction={idx % 2 === 0 ? 'right' : 'up'} delay={0.2 + idx * 0.1}>
                <div className="flex flex-col gap-2">
                  <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl">
                    <img src={item.img} alt={item.label} className="w-full h-full object-cover" />
                  </div>
                  <p className="text-center font-medium text-xs text-[#00B4D8] uppercase tracking-widest">{item.label}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────
// THEMATIC LINES
// ─────────────────────────────────────────────
const thematicLinesWithDisciplines: Record<string, string> = {
  "Neurorrehabilitación": "Robótica, Electroestimulación, Neuroprótesis, Interfaz cerebro computador",
  "Robótica y neuroprótesis": "Robótica de rehabilitación, Prótesis neurales, Exoesqueletos",
  "Electroestimulación": "Estimulación eléctrica funcional, Neuromodulación, Terapia física",
  "Interfaz cerebro computador": "BCI, Señales neuronales, Neurofeedback",
  "Biosensores y biomarcadores": "Diagnóstico remoto, Wearables, Monitorización continua",
  "Rendimiento deportivo": "Alto rendimiento deportivo, Biomecánica, Prevención de lesiones",
  "Innovación social": "Impacto territorial, Modelos de innovación social, Inclusión",
  "Gestión en innovación": "Gestión en innovación, Modelos de negocio, Transferencia tecnológica",
  "Innovación alimentaria": "Innovación alimentaria, Alimentación funcional, Nutraceuticales",
  "Innovación endémica": "Innovación territorial, Recursos locales, Desarrollo sostenible",
  "Inclusión de género": "Equidad de género, Diversidad, Accesibilidad",
  "Ciencia de datos": "Ciencia de datos, Machine learning, Big data en salud",
  "Biomateriales": "Biomateriales, Ingeniería de tejidos, Implantes inteligentes"
};

const ThematicLines = () => (
  <section id="tematicas" className="py-24 md:py-32 bg-[#040d1a]/60 backdrop-blur-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-16">
        <RevealOnScroll direction="up">
          <div className="inline-flex items-center gap-2 text-[#C5A059] mb-4">
            <div className="w-8 h-px bg-[#C5A059]"></div>
            <span className="text-sm font-semibold uppercase tracking-widest">Contenido</span>
          </div>
          <h2 className="text-5xl font-semibold text-white tracking-tight">
            Líneas <span className="text-[#C5A059]">temáticas</span>
          </h2>
        </RevealOnScroll>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {THEMATIC_LINES.map((line, idx) => (
          <RevealOnScroll key={idx} direction="up" delay={idx * 0.05}>
            <div
              className="bg-white/5 backdrop-blur-sm p-7 rounded-2xl border-2 border-[#C5A059] shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300 cursor-default group relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-8 h-8 rounded-lg bg-[#C5A059]/10 flex items-center justify-center mb-4 group-hover:bg-[#C5A059]/15 transition-colors">
                  <span className="text-xl font-semibold text-[#C5A059] transition-colors">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <p className="font-medium text-2xl text-white leading-snug">{line}</p>
                <p className="text-[#C5A059] text-sm mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium">
                  {thematicLinesWithDisciplines[line] || 'Áreas relacionadas'}
                </p>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// ACTIVITIES — con Parallax en fondo
// ─────────────────────────────────────────────
const Activities = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section ref={ref} id="actividades" className="relative py-24 md:py-32 bg-[#0D1B2A] text-white overflow-hidden">
      {/* Background decorativo con parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-transparent/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00B4D8]/3 rounded-full blur-3xl"></div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4 order-2 lg:order-1">
          {[
              { icon: <Rocket className="w-10 h-10 text-[#C5A059]" />, text: 'Charlas magistrales' },
              { icon: <Lightbulb className="w-10 h-10 text-[#C5A059]" />, text: 'Feria de innovación en salud' },
              { icon: <MousePointerClick className="w-10 h-10 text-[#C5A059]" />, text: 'Poster y presentaciones orales' },
              { icon: <Trophy className="w-10 h-10 text-[#C5A059]" />, text: 'Desafío de innovación en salud' },
              { icon: <GraduationCap className="w-10 h-10 text-[#C5A059]" />, text: 'Workshops tecnológicos' },
              { icon: <UserRoundCheck className="w-10 h-10 text-[#C5A059]" />, text: 'Córtel de consolidación' }
            ].map((item, idx) => (
              <RevealOnScroll key={idx} direction="left" delay={idx * 0.1}>
                <div
                  className="flex flex-col items-start gap-3 bg-white/5 p-6 rounded-2xl hover:bg-white/10 transition-all border border-white/5 hover:border-[#C5A059]/30 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="font-medium text-xl leading-snug text-slate-200">{item.text}</span>
                </div>
              </RevealOnScroll>
            ))}
          </div>
          <div className="order-1 lg:order-2">
            <RevealOnScroll direction="right">
              <div className="inline-flex items-center gap-2 text-[#C5A059] mb-5">
              <div className="w-8 h-px bg-[#C5A059]"></div>
              <span className="text-sm font-semibold uppercase tracking-widest">Programa</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-semibold mb-8 tracking-tight leading-tight">
              Actividades <br /><span className="text-[#C5A059]">del Congreso</span>
            </h2>
            <p className="text-xl text-slate-400 leading-relaxed font-light">
              Actividades diseñadas para el intercambio de ideas, co-creación de soluciones, aprendizaje y networking estratégico entre el ecosistema de innovación en salud.
            </p>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────
// TIMELINE CHALLENGE
// ─────────────────────────────────────────────
const TimelineChallenge = () => {
  const stepIcons = [Rocket, GraduationCap, MousePointerClick, Handshake, Lightbulb, UserRoundCheck, Trophy];

  return (
  <section id="desafio" className="py-24 md:py-32 bg-[#0A2463]/50 backdrop-blur-sm overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <div className="inline-flex items-center gap-2 text-[#C5A059] mb-5">
          <div className="w-8 h-px bg-[#C5A059]"></div>
          <span className="text-sm font-semibold uppercase tracking-widest">Desafío</span>
          <div className="w-8 h-px bg-[#C5A059]"></div>
        </div>
        <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6 tracking-tight">
          Desafío de Innovación Abierta<br />
          <span className="text-[#00B4D8]">Teletón – USS</span>
        </h2>
        <div className="max-w-3xl mx-auto p-8 border-2 border-[#00B4D8]/30 rounded-3xl bg-[#00B4D8]/5 backdrop-blur-sm">
          <p className="text-xl text-white/80 font-medium leading-relaxed">
            Desafío para estudiantes USS a nivel nacional para el desarrollo de soluciones territoriales del proceso de rehabilitación e inclusión.
          </p>
        </div>
      </div>

      {/* ── Carrusel infinito ── */}
      <div
        className="relative overflow-hidden"
        style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)' }}
      >
        {/* Wrapper scrollable */}
        <div className="track-scrollable pb-4 w-full">
          {/* Pista animada — se pausa al hover */}
          <div className="flex gap-0 timeline-track w-max">
            {/* Contenido cuadruplicado para bucle y buffer de scroll sin borde visible */}
            {[...TIMELINE, ...TIMELINE, ...TIMELINE, ...TIMELINE].map((step, idx) => {
              const IconComponent = stepIcons[idx % TIMELINE.length];
              return (
              <div key={idx} className="flex items-start shrink-0">
                {/* Paso */}
                <div className="flex flex-col items-center w-56 px-2">
                  {/* Nodo con ícono */}
                  <div className="w-12 h-12 rounded-full bg-[#0A2463] text-[#C5A059] flex items-center justify-center shadow-lg border-2 border-[#C5A059] z-10 shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  {/* Card */}
                  <div className="mt-4 bg-[#0D1B2A]/80 backdrop-blur-sm border border-white/10 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all rounded-2xl p-5 text-center w-full cursor-default">
                    <p className="text-[#00B4D8] font-semibold text-xs uppercase tracking-widest mb-1">{step.month}</p>
                    <h4 className="font-semibold text-white text-base mb-2 leading-tight">{step.title}</h4>
                    <p className="text-sm text-white/60 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
                {/* Conector */}
                <div className="flex items-center mt-6 w-12 shrink-0">
                  <div className="w-full h-px bg-gradient-to-r from-[#C5A059] to-[#00B4D8]"></div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

// ─────────────────────────────────────────────
// GALLERY
// ─────────────────────────────────────────────
const Gallery = () => {
  const images = [
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933917/1775143700444_pf34w6.jpg',
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933917/1775143694129_fk379l.jpg',
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933916/1774995764401_gvpekd.jpg',
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933916/1774995749930_rs2epl.jpg',
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933915/1774618016786_zpjre5.jpg',
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933916/1774618027931_k56ei1.jpg',
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933916/1774995742174_itykdu.jpg',
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933916/1774618030467_gpgvrb.jpg',
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933915/1774618024126_bl49tj.jpg',
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933916/1774995766495_oib3cx.jpg',
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933917/1775143700941_ajxrj1.jpg',
    'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775933916/1774618026804_qcwpef.jpg'
  ];

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-20 bg-[#040d1a]/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[#C5A059] mb-5">
            <div className="w-8 h-px bg-[#C5A059]"></div>
            <span className="text-sm font-semibold uppercase tracking-widest">Galería</span>
            <div className="w-8 h-px bg-[#C5A059]"></div>
          </div>
          <h2 className="text-4xl font-semibold text-white tracking-tight">
            Lanzamiento Desafío de <span className="text-[#00B4D8]">Innovación Abierta</span>
          </h2>
        </div>

        <div
          className="relative overflow-hidden"
          style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)' }}
        >
          <div className="track-scrollable pb-4 w-full">
            <div className="flex gallery-track w-max">
              {[...images, ...images, ...images].map((src, idx) => (
                <div 
                  key={idx}
                  className="shrink-0 w-72 mx-3 cursor-pointer group"
                  onClick={() => setSelectedImage(src)}
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all">
                    <img
                      src={src}
                      alt={`Galería ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white/70 hover:text-white text-4xl"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
          <img
            src={selectedImage}
            alt="Imagen ampliada"
            className="max-w-full max-h-[90vh] object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </section>
  );
};

// ─────────────────────────────────────────────
// SPEAKERS — con Parallax en el fondo
// ─────────────────────────────────────────────
const SpeakersSection = ({ onSelectSpeaker }: { onSelectSpeaker: (speaker: Speaker) => void }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={ref} id="speakers" className="relative py-24 md:py-32 text-white overflow-hidden">
      {/* Fondo con parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop"
          alt="Congreso"
          className="w-full h-[120%] object-cover object-center"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B2A]/95 via-[#0A2463]/90 to-[#0D1B2A]/95 z-10"></div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Keynote Speakers */}
        <div className="mb-20">
          <div className="inline-flex items-center gap-2 text-[#C5A059] mb-5">
            <div className="w-8 h-px bg-[#C5A059]"></div>
            <span className="text-sm font-semibold uppercase tracking-widest">Conferencistas</span>
          </div>
          <h2 className="text-5xl font-semibold mb-14 tracking-tight">
            Keynote <span className="text-[#C5A059]">Speakers</span>
          </h2>
          {/* Carrusel infinito keynote */}
          <div
            className="relative overflow-hidden"
            style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)' }}
          >
            <div className="track-scrollable pb-4 w-full">
              <div className="flex speakers-track w-max">
                {[
                  ...SPEAKERS.filter(s => s.id.startsWith('k')),
                  ...SPEAKERS.filter(s => s.id.startsWith('k')),
                  ...SPEAKERS.filter(s => s.id.startsWith('k')),
                  ...SPEAKERS.filter(s => s.id.startsWith('k'))
                ].map((speaker, idx) => (
                  <div 
                    key={idx} 
                    className="group shrink-0 w-64 mx-4 cursor-pointer"
                    onClick={() => onSelectSpeaker(speaker)}
                  >
                    <div className="w-full aspect-square rounded-[1.5rem] overflow-hidden mb-5 border-2 border-white/10 group-hover:border-[#C5A059] transition-all duration-500 shadow-2xl">
                      <img
                        src={speaker.image}
                        alt={speaker.name}
                        className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                      />
                    </div>
                    <h4 className="font-semibold text-xl leading-tight mb-2 text-white group-hover:text-[#C5A059] transition-colors">{speaker.name}</h4>
                    <p className="text-lg text-[#00B4D8] font-medium leading-relaxed">{speaker.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Carrusel Referentes Nacionales */}
        <div className="pt-14 border-t border-white/10">
          <h2 className="text-3xl font-semibold mb-10 tracking-tight">
            Referentes <span className="text-[#C5A059]">Nacionales</span>
          </h2>
          <div
            className="relative overflow-hidden"
            style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)' }}
          >
            <div className="track-scrollable pb-4 w-full">
              <div className="flex speakers-track w-max">
                {[
                  ...SPEAKERS.filter(s => s.id.startsWith('n')),
                  ...SPEAKERS.filter(s => s.id.startsWith('n')),
                  ...SPEAKERS.filter(s => s.id.startsWith('n')),
                  ...SPEAKERS.filter(s => s.id.startsWith('n'))
                ].map((speaker, idx) => (
                  <div 
                    key={idx} 
                    className="group shrink-0 w-64 mx-4 cursor-pointer"
                    onClick={() => onSelectSpeaker(speaker)}
                  >
                    <div className="w-full aspect-square rounded-[1.5rem] overflow-hidden mb-5 border-2 border-white/10 group-hover:border-[#C5A059] transition-all duration-500 shadow-2xl">
                      <img
                        src={speaker.image}
                        alt={speaker.name}
                        className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                      />
                    </div>
                    <h4 className="font-semibold text-xl leading-tight mb-2 text-white group-hover:text-[#C5A059] transition-colors">{speaker.name}</h4>
                    <p className="text-lg text-cyan-400 font-medium leading-relaxed">{speaker.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────
// REGISTRATION
// ─────────────────────────────────────────────
const Registration = ({ onOpenModal }: { onOpenModal: (type: 'uss' | 'general') => void }) => (
  <section id="registro" className="py-24 md:py-32 bg-[#040d1a]/60 backdrop-blur-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 text-[#C5A059] mb-5">
          <div className="w-8 h-px bg-[#C5A059]"></div>
          <span className="text-sm font-semibold uppercase tracking-widest">Registro</span>
          <div className="w-8 h-px bg-[#C5A059]"></div>
        </div>
        <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight">
          Inscríbete <span className="text-[#00B4D8]">al Congreso</span>
        </h2>
        <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed font-light">
          Asegura tu lugar en el evento de innovación en rehabilitación más importante del año.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Comunidad USS */}
        <div className="bg-[#0A2463]/80 backdrop-blur-sm text-white rounded-3xl p-10 relative overflow-hidden group shadow-2xl transition-all hover:-translate-y-2 flex flex-col border border-white/10">
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#C5A059]/10 rounded-full blur-3xl group-hover:bg-[#C5A059]/20 transition-all"></div>
          <div className="absolute top-0 left-0 right-0 h-1 uss-gradient-bar"></div>
          <div className="relative z-10 flex-1 flex flex-col">
            <div className="mb-7">
              <h3 className="text-2xl font-semibold mb-1">Comunidad USS</h3>
              <p className="text-[#C5A059] font-medium text-sm uppercase tracking-widest">Estudiantes, Académicos y Egresados</p>
            </div>
            <div className="text-5xl font-black mb-8 text-[#C5A059]">$30.000</div>
            <ul className="space-y-3.5 mb-10 flex-1">
              {['Acceso total a charlas magistrales', 'Certificado de asistencia digital', 'Acceso a feria de innovación', 'Coffee break incluido'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/60 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]"></div>
                  </div>
                  <span className="text-base font-medium opacity-90">{item}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onOpenModal('uss')}
              className="w-full bg-[#C5A059] text-[#0A2463] py-4 rounded-xl font-black text-base hover:bg-white transition-all uppercase tracking-widest"
            >
              REGISTRO COMUNIDAD
            </button>
          </div>
        </div>

        {/* Público General */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-10 border-2 border-white/20 shadow-xl transition-all hover:-translate-y-2 flex flex-col">
          <div className="flex-1 flex flex-col">
            <div className="mb-7">
              <h3 className="text-2xl font-semibold text-white mb-1">Público General</h3>
              <p className="text-white/50 font-medium text-sm uppercase tracking-widest">Profesionales y Emprendedores</p>
            </div>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-black text-white">$60.000</span>
              <span className="text-base font-normal text-white/50">CLP</span>
            </div>
            <ul className="space-y-3.5 mb-10 flex-1">
              {['Acceso total a charlas magistrales', 'Certificado de asistencia impreso', 'Pack de bienvenida', 'Acceso a workshops técnicos', 'Coffee break y Almuerzo'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/10 border border-white/30 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                  </div>
                  <span className="text-base font-medium text-white/80">{item}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onOpenModal('general')}
              className="w-full bg-[#0A2463] text-white py-4 rounded-xl font-black text-base hover:bg-[#C5A059] hover:text-[#0A2463] transition-all uppercase tracking-widest border border-white/20"
            >
              COMPRAR ENTRADA
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// PARTICIPATING COMPANIES
// ─────────────────────────────────────────────
const ParticipatingCompanies = () => (
  <section className="py-20 bg-[#0A2463]/50 backdrop-blur-sm border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400 mb-2">Con el apoyo de</p>
        <h2 className="text-3xl font-semibold text-white uppercase tracking-tight">
          Empresas <span className="text-[#00B4D8]">Participantes</span>
        </h2>
      </div>

      {/* Fisiomed — Sponsor Principal */}
      <div className="flex justify-center mb-12">
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#00B4D8] border border-[#00B4D8]/40 px-3 py-1 rounded-full">Sponsor Principal</span>
          <div className="grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100 cursor-pointer">
            <img
              src="https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775939063/LOGO-FISIOMED_editado-chico-300x100_qve6m4.png"
              alt="Fisiomed"
              className="h-48 md:h-72 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Divisor */}
      <div className="flex items-center gap-4 max-w-lg mx-auto mb-12">
        <div className="flex-1 h-px bg-slate-100"></div>
        <span className="text-xs text-slate-300 uppercase tracking-widest font-semibold">También participan</span>
        <div className="flex-1 h-px bg-slate-100"></div>
      </div>

      {/* Resto de empresas */}
      <div className="flex flex-wrap justify-center items-center gap-14 md:gap-24">
        {[
          { name: 'BTL', url: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775938609/cq5dam.web.320.320_xhmhy4.png' },
          { name: 'Teletón', url: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775928960/teleton-blanco-horizontal_yuj3em.svg' },
          { name: 'Kinesix XR', url: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772717804/logo-kinesix-xr_qsqg2k.webp' },
          { name: 'Clínica MEDS', url: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772919726/meds_fifqeh.jpg', isLarge: true }
        ].map((company, idx) => (
          <div key={idx} className={`flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-400 opacity-50 hover:opacity-100 cursor-pointer ${company.isLarge ? 'h-24 md:h-32' : 'h-12 md:h-16'}`}>
            <img
              src={company.url}
              alt={company.name}
              className={`max-h-full object-contain ${company.isLarge ? 'max-w-[320px] md:max-w-[440px] mix-blend-multiply' : 'max-w-[160px] md:max-w-[220px]'}`}
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────
const Footer = () => (
  <footer className="bg-[#0D1B2A] text-white">
    {/* Main footer content */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Column 1: Universidad */}
        <div>
          <h3 className="text-[#C5A059] font-semibold text-sm uppercase tracking-wider mb-4">Universidad</h3>
          <ul className="space-y-2">
            <li><a href="https://www.uss.cl/institucion/historia/" className="text-white/70 hover:text-white text-sm transition-colors">Historia</a></li>
            <li><a href="https://www.uss.cl/institucion/conocenos-uss/" className="text-white/70 hover:text-white text-sm transition-colors">Misión, Visión, Valores</a></li>
            <li><a href="https://www.uss.cl/sedes/" className="text-white/70 hover:text-white text-sm transition-colors">Sedes</a></li>
            <li><a href="https://www.uss.cl/acreditacion-y-calidad-uss/" className="text-white/70 hover:text-white text-sm transition-colors">Acreditación</a></li>
            <li><a href="https://investigacion.uss.cl/" className="text-white/70 hover:text-white text-sm transition-colors">Investigación</a></li>
          </ul>
        </div>

        {/* Column 2: Estudia en USS */}
        <div>
          <h3 className="text-[#C5A059] font-semibold text-sm uppercase tracking-wider mb-4">Estudia en USS</h3>
          <ul className="space-y-2">
            <li><a href="https://admision.uss.cl/" className="text-white/70 hover:text-white text-sm transition-colors">Pregrado</a></li>
            <li><a href="https://advance.uss.cl/" className="text-white/70 hover:text-white text-sm transition-colors">Advance</a></li>
            <li><a href="https://derechovespertino.uss.cl/" className="text-white/70 hover:text-white text-sm transition-colors">Vespertino</a></li>
            <li><a href="https://postgrados.uss.cl/" className="text-white/70 hover:text-white text-sm transition-colors">Postgrado</a></li>
            <li><a href="https://investigacion.uss.cl/doctorados/" className="text-white/70 hover:text-white text-sm transition-colors">Doctorado</a></li>
          </ul>
        </div>

        {/* Column 3: Servicios */}
        <div>
          <h3 className="text-[#C5A059] font-semibold text-sm uppercase tracking-wider mb-4">Servicios</h3>
          <ul className="space-y-2">
            <li><a href="https://reclutamiento.uss.cl/" className="text-white/70 hover:text-white text-sm transition-colors">Sé parte de USS</a></li>
            <li><a href="https://portalempleo.uss.cl/" className="text-white/70 hover:text-white text-sm transition-colors">Portal empleo</a></li>
            <li><a href="https://www.uss.cl/workuss" className="text-white/70 hover:text-white text-sm transition-colors">Work USS</a></li>
            <li><a href="https://ciudaddeportiva.uss.cl/" className="text-white/70 hover:text-white text-sm transition-colors">Club Deportivo</a></li>
            <li><a href="https://uss.blackboard.com/" className="text-[#C5A059] hover:text-white text-sm font-medium transition-colors">Blackboard</a></li>
          </ul>
        </div>

        {/* Column 4: Comunidad */}
        <div>
          <h3 className="text-[#C5A059] font-semibold text-sm uppercase tracking-wider mb-4">Comunidad</h3>
          <ul className="space-y-2">
            <li><a href="https://preuniversitario.uss.cl/" className="text-white/70 hover:text-white text-sm transition-colors">Preuniversitario</a></li>
            <li><a href="https://orienta.uss.cl/" className="text-white/70 hover:text-white text-sm transition-colors">Orienta USS</a></li>
            <li><a href="https://desarrolloestudiantil.uss.cl/" className="text-white/70 hover:text-white text-sm transition-colors">Desarrollo Estudiantil</a></li>
          </ul>
        </div>

        {/* Column 5: Contacto */}
        <div>
          <h3 className="text-[#C5A059] font-semibold text-sm uppercase tracking-wider mb-4">Contáctanos</h3>
          <a href="mailto:callcenter@uss.cl" className="text-white/70 hover:text-white text-sm flex items-center gap-2 mb-2">
            <img src="https://cdn.uss.cl/content/uploads/2024/11/28143454/correo.png" className="w-4 h-4" alt="email" />
            callcenter@uss.cl
          </a>
          <p className="text-white/70 text-sm flex items-center gap-2 mb-4">
            <img src="https://cdn.uss.cl/content/uploads/2024/11/28143451/phone.png" className="w-4 h-4" alt="phone" />
            600 771 3000
          </p>
          <div className="flex gap-3">
            <a href="https://www.facebook.com/ComunidadUSS" target="_blank" className="text-white/70 hover:text-[#C5A059]">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.77,7.46H14.5v-1.9c0-.9.6-1.1,1-1.1h3V.5h-4.33C10.24.5,9.5,3.44,9.5,5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z"/></svg>
            </a>
            <a href="https://twitter.com/USanSebastian" target="_blank" className="text-white/70 hover:text-[#C5A059]">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://cl.linkedin.com/school/universidad-san-sebastian" target="_blank" className="text-white/70 hover:text-[#C5A059]">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://www.youtube.com/user/USanSebastian" target="_blank" className="text-white/70 hover:text-[#C5A059]">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href="https://www.instagram.com/usansebastian/" target="_blank" className="text-white/70 hover:text-[#C5A059]">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069-3.204 0-3.584-.012-4.849-.069-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Logos section */}
      <div className="border-t border-white/10 mt-12 pt-8">
        <div className="flex flex-wrap items-center justify-center gap-8">
          <img src="https://cdn.uss.cl/content/uploads/2025/10/22175619/USShorizontal-tagline-ilumina-blanco.svg" alt="Universidad San Sebastián" className="h-12" />
          <img src="https://cdn.uss.cl/content/uploads/2025/03/14171051/Acreditaciones-institucionales-2025-pt1.png" alt="Acreditación" className="h-8" />
          <img src="https://cdn.uss.cl/content/uploads/2025/09/30191037/Acreditaciones-institucionales-2026-pt2.png" alt="Acreditación" className="h-8" />
          <img src="https://cdn.uss.cl/content/uploads/2025/07/03213550/QM-logo-white.png" alt="QM" className="h-8" />
        </div>
      </div>
    </div>

    {/* Copyright */}
    <div className="bg-[#0A1425] py-3 text-center">
      <p className="text-white/50 text-sm">
        USS · 2026 · <a href="https://www.uss.cl/politicas-de-privacidad-uss/" className="hover:text-white">Políticas de privacidad</a>
      </p>
    </div>
  </footer>
);

// ─────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────
export default function App() {
  const [modalConfig, setModalConfig] = useState<{ isOpen: boolean, type: 'uss' | 'general' | null }>({
    isOpen: false,
    type: null
  });

  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);

  const openModal = (type: 'uss' | 'general') => {
    setModalConfig({ isOpen: true, type });
  };

  const closeModal = () => {
    setModalConfig({ ...modalConfig, isOpen: false });
  };

  return (
    <div className="min-h-screen font-body selection:bg-[#C5A059]/30 selection:text-[#0A2463]">
      {/* Video de fondo global fijo */}
      <div id="global-video-container" className="fixed inset-0 -z-10">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          className="w-full h-full object-cover"
          src="https://res.cloudinary.com/dfvfy8tqk/video/upload/v1773079766/Multimedia1_ekhcsy.mp4"
        />
        <div id="global-video-overlay" className="absolute inset-0 bg-[#040d1a]/50 transition-colors duration-500" />
      </div>
      <style>{`
        .track-scrollable {
          overflow-x: auto;
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE/Edge */
        }
        .track-scrollable::-webkit-scrollbar {
          display: none; /* Chrome/Safari/Opera */
        }
        .track-scrollable:hover {
          scrollbar-width: thin;
          scrollbar-color: #00B4D8 transparent;
        }
        .track-scrollable:hover::-webkit-scrollbar {
          display: block;
          height: 8px;
        }
        .track-scrollable:hover::-webkit-scrollbar-track {
          background: transparent;
        }
        .track-scrollable:hover::-webkit-scrollbar-thumb {
          background-color: #00B4D8;
          border-radius: 20px;
        }
      `}</style>
      <Navbar onOpenModal={openModal} />
      <Hero onOpenModal={openModal} />
      <EventCountdownSection />
      <Audience />
      <TimelineChallenge />
      <Gallery />
      <ThematicLines />
      <Activities />
      <SpeakersSection onSelectSpeaker={setSelectedSpeaker} />
      <Registration onOpenModal={openModal} />
      <ParticipatingCompanies />
      <Footer />

      <RegistrationModal
        isOpen={modalConfig.isOpen}
        onClose={closeModal}
        type={modalConfig.type}
        onSwitchType={(newType) => setModalConfig({ isOpen: true, type: newType })}
      />

      {selectedSpeaker && (
        <AnimatePresence>
          <SpeakerModal
            speaker={selectedSpeaker}
            onClose={() => setSelectedSpeaker(null)}
          />
        </AnimatePresence>
      )}
    </div>
  );
}
