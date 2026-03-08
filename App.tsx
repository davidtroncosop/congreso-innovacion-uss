
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Mic2, BadgeCheck, Users, Trophy, Settings, Handshake } from 'lucide-react';
import { SPEAKERS, THEMATIC_LINES, TIMELINE } from './constants';
import { Speaker } from './types';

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

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          type: type === 'uss' ? 'Comunidad USS' : 'Público General',
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        setStep('success');
      } else {
        alert('Hubo un error al procesar tu registro. Por favor intenta nuevamente.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error de conexión. Intenta más tarde.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0A2463]/85 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
        style={{ animation: 'modalIn 0.35s cubic-bezier(.22,1,.36,1)' }}>
        <div className="absolute top-0 left-0 right-0 h-1.5 uss-gradient-bar"></div>
        <button onClick={onClose} className="absolute top-5 right-5 text-slate-400 hover:text-[#0A2463] transition-colors w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100">
          <span className="material-symbols-outlined">close</span>
        </button>

        {step === 'form' ? (
          <div className="p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 rounded-full bg-[#C5A059]"></div>
              <h3 className="text-2xl font-semibold text-[#0A2463]">
                {type === 'uss' ? 'Registro Comunidad USS' : 'Inscripción General'}
              </h3>
            </div>
            <p className="text-slate-500 mb-8 font-medium text-base">
              {type === 'uss' ? 'Acceso liberado para la comunidad universitaria.' : 'Inscríbete para asegurar tu entrada al congreso.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Nombre Completo</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50 text-[#0A2463] focus:ring-0 focus:border-[#0A2463] outline-none transition-all font-medium"
                  placeholder="Juan Pérez"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Correo Electrónico</label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border-2 bg-slate-50 text-[#0A2463] focus:ring-0 outline-none transition-all font-medium ${emailError ? 'border-amber-400 focus:border-amber-500' : 'border-slate-200 focus:border-[#0A2463]'}`}
                  placeholder={type === 'uss' ? 'nombre@uss.cl' : 'ejemplo@correo.cl'}
                />
                {emailError && (
                  <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-amber-700 text-sm font-medium">{emailError}</p>
                    {onSwitchType && (
                      <button
                        type="button"
                        onClick={() => onSwitchType('general')}
                        className="mt-2 text-sm font-bold text-[#0A2463] underline hover:text-[#C5A059] transition-colors"
                      >
                        → Inscribirme como Público Externo
                      </button>
                    )}
                  </div>
                )}
              </div>
              {type === 'uss' ? (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Carrera / Facultad</label>
                    <input
                      required
                      type="text"
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50 text-[#0A2463] focus:ring-0 focus:border-[#0A2463] outline-none transition-all font-medium"
                      placeholder="Ej. Ingeniería Civil Industrial"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Sede</label>
                    <select
                      required
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50 text-[#0A2463] focus:ring-0 focus:border-[#0A2463] outline-none transition-all font-medium appearance-none"
                    >
                      <option value="" disabled>Selecciona tu sede</option>
                      <option value="Sede Santiago">Sede Santiago</option>
                      <option value="Sede Concepción">Sede Concepción</option>
                      <option value="Sede Valdivia">Sede Valdivia</option>
                      <option value="Sede De la Patagonia">Sede De la Patagonia</option>
                      <option value="Modalidad Advance / Online">Modalidad Advance / Online</option>
                      <option value="Otra">Otra</option>
                    </select>
                  </div>
                </>
              ) : (
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Empresa u Organización</label>
                  <input
                    required
                    type="text"
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-slate-50 text-[#0A2463] focus:ring-0 focus:border-[#0A2463] outline-none transition-all font-medium"
                    placeholder="Nombre de tu empresa"
                  />
                </div>
              )}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full bg-[#0A2463] text-white py-4 rounded-xl font-black text-base transition-all shadow-lg flex items-center justify-center gap-2 uppercase tracking-widest ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-[#C5A059] hover:text-[#0A2463]'}`}
                >
                  {loading ? (
                    <>
                      <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                      PROCESANDO...
                    </>
                  ) : 'FINALIZAR REGISTRO'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
              <span className="material-symbols-outlined text-5xl">check_circle</span>
            </div>
            <h3 className="text-3xl font-black text-[#0A2463] mb-4">¡Registro Exitoso!</h3>
            <p className="text-slate-500 mb-8 font-medium">
              Hemos enviado un correo con los detalles de tu participación y el código QR de acceso. ¡Nos vemos en octubre!
            </p>
            <button onClick={onClose} className="bg-[#0A2463] text-white px-10 py-4 rounded-xl font-bold hover:bg-[#C5A059] hover:text-[#0A2463] transition-all uppercase tracking-widest">
              CERRAR
            </button>
          </div>
        )}
      </div>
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
    { name: 'Temáticas', id: 'tematicas' },
    { name: 'Actividades', id: 'actividades' },
    { name: 'Desafío', id: 'desafio' },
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
      ? 'bg-white shadow-md py-3 border-b border-gray-200'
      : 'bg-white/90 backdrop-blur-md shadow-sm py-4'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-5">
            <img src="https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772040104/descarga_rwchuc.jpg" alt="USS Logo" className="h-9 md:h-11 rounded-lg" />
            <div className="w-px h-7 bg-gray-300 hidden md:block"></div>
            <span className="font-display font-bold text-[#0A2463] tracking-tight hidden md:block text-sm">
              Fronteras en <span className="text-[#C5A059]">Innovación 2026</span>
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
                  : 'text-slate-600 hover:text-[#0A2463] hover:bg-slate-100'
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

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-[#0A2463] p-2 hover:bg-slate-100 rounded-md">
            <span className="material-symbols-outlined text-3xl">{isMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-200 shadow-xl transition-all duration-300 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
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
          <div className="w-full aspect-square bg-[#0A2463]/80 border border-[#C5A059]/30 rounded-2xl flex items-center justify-center shadow-xl">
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
    <section ref={ref} className="relative min-h-screen flex items-center bg-[#040d1a] overflow-hidden">

      {/* Fondo — chip animado */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 opacity-50">
        <ChipBg />
      </motion.div>

      {/* Orbs y grid sutil */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[15%] left-[10%] w-72 h-72 bg-[#C5A059]/15 rounded-full blur-[80px] animate-pulse" style={{ animationDuration: '4s' }}></div>
        <div className="absolute top-[60%] right-[8%] w-96 h-96 bg-[#00B4D8]/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '6s' }}></div>
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      {/* Oscurecimiento */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#040d1a]/70 via-[#040d1a]/50 to-[#040d1a] z-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#040d1a]/80 via-transparent to-[#040d1a]/40 z-20"></div>

      {/* Línea decorativa USS */}
      <div className="absolute top-0 left-0 right-0 h-1 z-30 uss-gradient-bar"></div>


      {/* Contenido con parallax suave */}
      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-20">
        <div className="max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: 'easeOut' }}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 backdrop-blur-sm text-[#C5A059] font-bold text-xs tracking-[0.2em] uppercase mb-10">
              <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full animate-pulse"></span>
              Primera Edición &nbsp;·&nbsp; Octubre 2026
            </div>

            {/* Título */}
            <h1 className="font-display font-black text-white leading-[0.95] mb-10 tracking-tight">
              <span className="block text-5xl md:text-7xl lg:text-8xl uppercase tracking-[0.04em] text-white/80 mb-2">Congreso</span>
              <span
                className="block text-6xl md:text-8xl lg:text-[6.5rem] uppercase leading-none"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #C5A059 0%, #ffe49a 40%, #C5A059 70%, #d4a832 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundSize: '200% auto',
                  animation: 'shimmerGold 4s linear infinite'
                }}
              >
                Fronteras en<br />Innovación
              </span>
            </h1>

            {/* Info */}
            <div className="space-y-3 mb-12 border-l-2 border-[#C5A059]/40 pl-6">
              <p className="text-xl md:text-2xl font-medium text-slate-300 leading-snug">
                Facultad de Ciencias de la Rehabilitación y Calidad de Vida
              </p>
              <div className="flex items-center gap-3 text-[#00B4D8] font-semibold text-lg md:text-xl">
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
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMd_OskuohaGDcR7PPCd1w1wvI8QEbjvs-sr_DIh9zLYX_zjrT_XsQm2evtr1OMLb8pVPt6RkMPCWMMYh68OkWYzpfU3lA84cyC5vnBaicjUjtbl8rCA2vZlRJz2UCYFD8nU7PcxsFgnW6EXZzyvUEEll-jYsiPcH1vu9L1CAOL4iA9ckOyv96Nje99PA-BAqoRZfpVBnO5Q1ciRSHPCOD8jWDo1A2_IapZur-hQMwy8DQWkQMDx43hkJqZG5hRTxLzw3eZaWu"
                  className="h-11 invert brightness-0 opacity-60 hover:opacity-100 transition-opacity"
                  alt="Teletón"
                />
              </div>
              <p className="text-slate-400 font-semibold text-base">
                <span className="text-white">Entrada General: $50.000</span>
                <span className="mx-3 opacity-30">|</span>
                <span className="text-[#00B4D8]">Comunidad USS: Gratis</span>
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
  <section className="py-14 bg-[#0A2463] border-y border-white/5 relative overflow-hidden">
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
    { label: 'Impacto territorial', img: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772915609/torrres-del-paine-5_tqnu0m.png', y: imgY3 }
  ];

  return (
    <section ref={ref} id="publico" className="py-24 md:py-32 bg-[#0A2463] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[#C5A059] mb-5">
              <div className="w-8 h-px bg-[#C5A059]"></div>
              <span className="text-sm font-semibold uppercase tracking-widest">Audiencia</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-semibold mb-8 tracking-tight leading-tight">
              ¿A quién va<br />
              <span className="text-[#C5A059]">dirigido?</span>
            </h2>
            <p className="text-xl text-slate-300 leading-relaxed mb-10 font-light">
              Profesionales del área de rehabilitación y calidad de vida, académicos y estudiantes de carreras afines, emprendedores y startups del ecosistema de salud.
            </p>
            <div className="flex flex-col gap-3">
              {['Kinesiólogos y Terapeutas Ocupacionales', 'Fonoaudiólogos y Educadores Diferenciales', 'Investigadores y Académicos', 'Emprendedores del ecosistema salud-tech'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/60 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]"></div>
                  </div>
                  <span className="text-base text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Imágenes con parallax escalonado */}
          <div className="flex gap-4 md:gap-5 h-[480px] overflow-hidden">
            {images.map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col gap-3 overflow-hidden">
                <motion.div style={{ y: item.y }} className="w-full h-full rounded-[1.75rem] overflow-hidden border-2 border-white/10 shadow-2xl">
                  <img src={item.img} alt={item.label} className="w-full h-full object-cover object-center scale-110" />
                </motion.div>
                <p className="text-center font-medium text-sm text-[#00B4D8] uppercase tracking-tight">{item.label}</p>
              </div>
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
const ThematicLines = () => (
  <section id="tematicas" className="py-24 md:py-32 bg-[#F8FAFC]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 text-[#0A2463] mb-4">
          <div className="w-8 h-px bg-[#0A2463]"></div>
          <span className="text-sm font-semibold uppercase tracking-widest">Contenido</span>
        </div>
        <h2 className="text-5xl font-semibold text-[#0A2463] tracking-tight">
          Líneas <span className="text-[#C5A059]">temáticas</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {THEMATIC_LINES.map((line, idx) => (
          <div
            key={idx}
            className="bg-white p-7 rounded-2xl border border-slate-100 border-l-4 border-l-[#0A2463] shadow-sm hover:-translate-y-2 hover:shadow-xl hover:border-l-[#C5A059] transition-all duration-300 cursor-default group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0A2463]/8 flex items-center justify-center mb-4 group-hover:bg-[#C5A059]/15 transition-colors">
              <span className="text-xl font-semibold text-[#0A2463] group-hover:text-[#C5A059] transition-colors">{String(idx + 1).padStart(2, '0')}</span>
            </div>
            <p className="font-medium text-2xl text-[#0A2463] leading-snug">{line}</p>
          </div>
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
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#0A2463]/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00B4D8]/3 rounded-full blur-3xl"></div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4 order-2 lg:order-1">
            {[
              { icon: <Mic2 className="w-6 h-6 text-[#C5A059]" />, text: 'Charlas magistrales' },
              { icon: <BadgeCheck className="w-6 h-6 text-[#C5A059]" />, text: 'Feria de innovación en salud' },
              { icon: <Users className="w-6 h-6 text-[#C5A059]" />, text: 'Poster y presentaciones orales' },
              { icon: <Trophy className="w-6 h-6 text-[#C5A059]" />, text: 'Desafío de innovación en salud' },
              { icon: <Settings className="w-6 h-6 text-[#C5A059]" />, text: 'Workshops tecnológicos' },
              { icon: <Handshake className="w-6 h-6 text-[#C5A059]" />, text: 'Cóctel de consolidación' }
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start gap-3 bg-white/5 p-6 rounded-2xl hover:bg-white/10 transition-all border border-white/5 hover:border-[#C5A059]/30 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="font-medium text-xl leading-snug text-slate-200">{item.text}</span>
              </div>
            ))}
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-[#C5A059] mb-5">
              <div className="w-8 h-px bg-[#C5A059]"></div>
              <span className="text-sm font-semibold uppercase tracking-widest">Programa</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-semibold mb-8 tracking-tight leading-tight">
              Actividades <br /><span className="text-[#C5A059]">del Congreso</span>
            </h2>
            <p className="text-xl text-slate-400 leading-relaxed font-light">
              Espacios diseñados para la cocreación, el aprendizaje y el networking estratégico entre referentes de la rehabilitación e innovación.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────
// TIMELINE CHALLENGE
// ─────────────────────────────────────────────
const TimelineChallenge = () => (
  <section id="desafio" className="py-24 md:py-32 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <div className="inline-flex items-center gap-2 text-[#0A2463] mb-5">
          <div className="w-8 h-px bg-[#0A2463]"></div>
          <span className="text-sm font-semibold uppercase tracking-widest">Desafío</span>
          <div className="w-8 h-px bg-[#0A2463]"></div>
        </div>
        <h2 className="text-4xl md:text-5xl font-semibold text-[#0A2463] mb-6 tracking-tight">
          Desafío de Innovación Abierta<br />
          <span className="text-[#00B4D8]">Teletón – USS</span>
        </h2>
        <div className="max-w-3xl mx-auto p-8 border-2 border-[#00B4D8]/30 rounded-3xl bg-[#00B4D8]/5">
          <p className="text-xl text-slate-600 font-medium leading-relaxed">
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
            {[...TIMELINE, ...TIMELINE, ...TIMELINE, ...TIMELINE].map((step, idx) => (
              <div key={idx} className="flex items-start shrink-0">
                {/* Paso */}
                <div className="flex flex-col items-center w-56 px-2">
                  {/* Nodo */}
                  <div className="w-12 h-12 rounded-2xl bg-[#0A2463] text-white flex items-center justify-center font-bold text-lg shadow-lg border-4 border-white z-10 shrink-0">
                    {(idx % TIMELINE.length) + 1}
                  </div>
                  {/* Card */}
                  <div className="mt-4 bg-white border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all rounded-2xl p-5 text-center w-full cursor-default">
                    <p className="text-[#00B4D8] font-semibold text-xs uppercase tracking-widest mb-1">{step.month}</p>
                    <h4 className="font-semibold text-[#0A2463] text-base mb-2 leading-tight">{step.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
                {/* Conector */}
                <div className="flex items-center mt-6 w-12 shrink-0">
                  <div className="w-full h-px bg-gradient-to-r from-[#0A2463] to-[#00B4D8]"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// SPEAKERS — con Parallax en el fondo
// ─────────────────────────────────────────────
const SpeakersSection = () => {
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
                  <div key={idx} className="group shrink-0 w-64 mx-4">
                    <div className="w-full aspect-square rounded-[1.5rem] overflow-hidden mb-5 border-2 border-white/10 group-hover:border-[#C5A059] transition-all duration-500 shadow-2xl">
                      <img
                        src={speaker.image}
                        alt={speaker.name}
                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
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

        {/* Referentes nacionales */}
        <div className="pt-14 border-t border-white/10">
          <h2 className="text-3xl font-semibold mb-14 tracking-tight">
            Referentes <span className="text-white">nacionales</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {SPEAKERS.filter(s => s.id.startsWith('n')).map(speaker => (
              <div key={speaker.id} className="group flex gap-5 items-center bg-white/5 hover:bg-white/10 p-4 rounded-2xl border border-white/5 hover:border-[#C5A059]/30 transition-all">
                <div className="w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-500 shadow-lg">
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-lg leading-tight group-hover:text-[#C5A059] transition-colors mb-1">{speaker.name}</h4>
                  <p className="text-sm text-slate-400 uppercase tracking-wider leading-relaxed">{speaker.role}</p>
                </div>
              </div>
            ))}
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
  <section id="registro" className="py-24 md:py-32 bg-[#F8FAFC]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 text-[#0A2463] mb-5">
          <div className="w-8 h-px bg-[#0A2463]"></div>
          <span className="text-sm font-semibold uppercase tracking-widest">Registro</span>
          <div className="w-8 h-px bg-[#0A2463]"></div>
        </div>
        <h2 className="text-5xl font-semibold text-[#0A2463] mb-4 tracking-tight">
          Inscríbete <span className="text-[#00B4D8]">al Congreso</span>
        </h2>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-light">
          Asegura tu lugar en el evento de innovación en rehabilitación más importante del año.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Comunidad USS */}
        <div className="bg-[#0A2463] text-white rounded-3xl p-10 relative overflow-hidden group shadow-2xl transition-all hover:-translate-y-2 flex flex-col">
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#C5A059]/10 rounded-full blur-3xl group-hover:bg-[#C5A059]/20 transition-all"></div>
          <div className="absolute top-0 left-0 right-0 h-1 uss-gradient-bar"></div>
          <div className="relative z-10 flex-1 flex flex-col">
            <div className="mb-7">
              <h3 className="text-2xl font-semibold mb-1">Comunidad USS</h3>
              <p className="text-[#C5A059] font-medium text-sm uppercase tracking-widest">Estudiantes, Académicos y Egresados</p>
            </div>
            <div className="text-5xl font-black mb-8 text-[#C5A059]">Gratis</div>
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
        <div className="bg-white rounded-3xl p-10 border-2 border-slate-100 shadow-xl transition-all hover:-translate-y-2 flex flex-col">
          <div className="flex-1 flex flex-col">
            <div className="mb-7">
              <h3 className="text-2xl font-semibold text-[#0A2463] mb-1">Público General</h3>
              <p className="text-slate-400 font-medium text-sm uppercase tracking-widest">Profesionales y Emprendedores</p>
            </div>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-black text-[#0A2463]">$50.000</span>
              <span className="text-base font-normal text-slate-400">CLP</span>
            </div>
            <ul className="space-y-3.5 mb-10 flex-1">
              {['Acceso total a charlas magistrales', 'Certificado de asistencia impreso', 'Pack de bienvenida', 'Acceso a workshops técnicos', 'Coffee break y Almuerzo'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0A2463]/10 border border-[#0A2463]/30 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0A2463]"></div>
                  </div>
                  <span className="text-base font-medium text-slate-600">{item}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onOpenModal('general')}
              className="w-full bg-[#0A2463] text-white py-4 rounded-xl font-black text-base hover:bg-[#C5A059] hover:text-[#0A2463] transition-all uppercase tracking-widest"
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
  <section className="py-20 bg-white border-t border-slate-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400 mb-2">Con el apoyo de</p>
        <h2 className="text-3xl font-semibold text-[#0A2463] uppercase tracking-tight">
          Empresas <span className="text-[#00B4D8]">Participantes</span>
        </h2>
      </div>

      {/* Fisiomed — Sponsor Destacado */}
      <div className="flex justify-center mb-12">
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#00B4D8] border border-[#00B4D8]/40 px-3 py-1 rounded-full">Sponsor Principal</span>
          <div className="grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100 cursor-pointer">
            <img
              src="https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772733303/LOGO-FISIOMED_editado-chico-300x100_qve6m4.png"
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
          { name: 'BTL', url: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772717831/cq5dam.web.320.320_xhmhy4.jpg' },
          { name: 'Kinesix XR', url: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772717804/logo-kinesix-xr_qsqg2k.webp' },
          { name: 'Graffos', url: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772718355/images_1_gfweta.png' },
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
  <footer className="bg-[#0A2463] text-white py-16 border-t border-white/5 relative overflow-hidden">
    <div className="absolute top-0 left-0 right-0 h-1 uss-gradient-bar"></div>
    <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <div className="flex justify-center items-center gap-6 mb-7">
        <img src="https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772040104/descarga_rwchuc.jpg" className="h-14 rounded-xl" alt="USS" />
      </div>
      <p className="text-slate-400 max-w-lg mx-auto mb-10 font-medium text-xl tracking-wide leading-relaxed">
        Facultad de Ciencias de la Rehabilitación y Calidad de Vida.<br />Universidad San Sebastián.
      </p>
      <div className="flex justify-center gap-8 mb-10">
        <a href="#" className="text-[#C5A059] hover:text-white font-bold text-xl transition-colors tracking-wider uppercase">Instagram</a>
        <a href="#" className="text-[#C5A059] hover:text-white font-bold text-xl transition-colors tracking-wider uppercase">LinkedIn</a>
        <a href="#" className="text-[#C5A059] hover:text-white font-bold text-xl transition-colors tracking-wider uppercase">Sitio USS</a>
      </div>
      <div className="w-24 h-px bg-white/10 mx-auto mb-8"></div>
      <p className="text-base text-slate-500 font-medium">© 2026 Universidad San Sebastián · Primera Edición · Santiago, Chile.</p>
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

  const openModal = (type: 'uss' | 'general') => {
    setModalConfig({ isOpen: true, type });
  };

  const closeModal = () => {
    setModalConfig({ ...modalConfig, isOpen: false });
  };

  return (
    <div className="min-h-screen font-body selection:bg-[#C5A059]/30 selection:text-[#0A2463]">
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
      <ThematicLines />
      <Activities />
      <TimelineChallenge />
      <SpeakersSection />
      <Registration onOpenModal={openModal} />
      <ParticipatingCompanies />
      <Footer />

      <RegistrationModal
        isOpen={modalConfig.isOpen}
        onClose={closeModal}
        type={modalConfig.type}
        onSwitchType={(newType) => setModalConfig({ isOpen: true, type: newType })}
      />
    </div>
  );
}
