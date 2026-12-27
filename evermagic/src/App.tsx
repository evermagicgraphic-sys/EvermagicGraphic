import { Canvas } from '@react-three/fiber';
import { PrintScene } from './components/PrintScene';
import { PanelTop, Lightbulb, Printer } from 'lucide-react';

const PHONE = '+919636777444';
const EMAIL = 'evermagicgraphic@gmail.com';
const WHATSAPP = `https://wa.me/919636777444?text=${encodeURIComponent('Hello Evermagic Graphic, I would like a quote for ')}`;
const gradient = 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-yellow-400';
const primary = 'px-8 py-4 bg-white text-black font-bold uppercase text-xs tracking-widest hover:bg-cyan-400 transition-colors text-center';
const secondary = 'px-8 py-4 border border-white/20 font-bold uppercase text-xs tracking-widest hover:bg-white/10 transition-colors text-center';

const services = [
  { icon: PanelTop, title: 'Sign Boards', desc: 'All kinds of indoor and outdoor sign boards for shops, offices and businesses.' },
  { icon: Lightbulb, title: 'LED & Flex', desc: 'LED boards and flex work for indoor and outdoor advertising.' },
  { icon: Printer, title: 'Digital Printing', desc: 'In-house printing on our Konica Minolta C4080.' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans relative overflow-x-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2, 10], fov: 45 }}>
          <PrintScene />
        </Canvas>
      </div>

      <nav className="relative z-10 flex flex-wrap justify-between items-center gap-4 px-6 py-8 md:px-12">
        <span className="text-xl font-bold tracking-tighter uppercase">Evermagic <span className="font-light opacity-60">Graphic</span></span>
        <div className="flex gap-6 text-[11px] uppercase tracking-[0.2em] opacity-70">
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
        <section className="min-h-[70vh] flex flex-col justify-center gap-6">
          <p className="text-xs uppercase tracking-widest text-cyan-400 font-bold">24x7 service all over Rajasthan</p>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-none">
            Sign Boards.<br /><span className={gradient}>Advertising.</span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-xl">Evermagic Graphic, Jodhpur: all kinds of indoor and outdoor advertising, from LED and flex sign boards to printing.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a className={primary} href={WHATSAPP} target="_blank" rel="noreferrer">Get a quote on WhatsApp</a>
            <a className={secondary} href={`tel:${PHONE}`}>Call us</a>
          </div>
        </section>

        <section id="services" className="py-24 border-t border-white/10">
          <h2 className="text-3xl font-extrabold uppercase mb-12">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s) => (
              <div key={s.title} className="p-8 bg-white/5 backdrop-blur-sm border-t-2 border-cyan-400/30">
                <s.icon className="w-8 h-8 text-cyan-400 mb-6" />
                <h3 className="text-lg uppercase tracking-widest font-bold mb-4">{s.title}</h3>
                <p className="text-sm text-neutral-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="py-24 border-t border-white/10">
          <h2 className="text-3xl font-extrabold uppercase mb-6">Contact Us</h2>
          <p className="text-neutral-400 mb-8">Call, WhatsApp or email us for a quote.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a className={primary} href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
            <a className={secondary} href={`tel:${PHONE}`}>96367 77444</a>
            <a className={`${secondary} normal-case`} href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </section>
      </main>

      <footer className="relative z-10 px-6 py-8 border-t border-white/10 text-center text-xs text-neutral-500">
        Evermagic Graphic · Jodhpur, Rajasthan
      </footer>
    </div>
  );
}
