import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  ChevronDown, 
  Globe, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  HardDrive, 
  Cpu, 
  Database, 
  Server, 
  Smartphone, 
  Monitor, 
  ShieldCheck, 
  Star, 
  Plus, 
  Minus,
  Menu,
  X,
  Search,
  ChevronRight,
  Zap,
  Layers,
  Cloud,
  ShieldAlert,
  Flame,
  Droplets,
  Trash2,
  RotateCw,
  AlertTriangle,
  MessageSquare,
  Mail,
  MapPin,
  Send,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types & Constants ---

type Locale = 'UK' | 'USA' | 'Germany' | 'France' | 'Singapore' | 'Australia';

interface LocaleData {
  phone: string;
  address: string;
  city: string;
  country: string;
  mapUrl: string;
}

const LOCALES: Record<Locale, LocaleData> = {
  UK: {
    phone: '+44 800 083 7891',
    address: '88 Wood Street, London, EC2V 7RS',
    city: 'London',
    country: 'United Kingdom',
    mapUrl: 'https://picsum.photos/seed/map-london/800/600'
  },
  USA: {
    phone: '+1 800 555 0199',
    address: '245 Park Avenue, New York, NY 10167',
    city: 'New York',
    country: 'United States',
    mapUrl: 'https://picsum.photos/seed/map-ny/800/600'
  },
  Germany: {
    phone: '+49 89 2109 4400',
    address: 'Maximilianstraße 13, 80539 Munich',
    city: 'Munich',
    country: 'Germany',
    mapUrl: 'https://picsum.photos/seed/map-munich/800/600'
  },
  France: {
    phone: '+33 1 53 43 27 00',
    address: '21 Boulevard Haussmann, 75009 Paris',
    city: 'Paris',
    country: 'France',
    mapUrl: 'https://picsum.photos/seed/map-paris/800/600'
  },
  Singapore: {
    phone: '+65 6823 1500',
    address: '10 Collyer Quay, 049315 Singapore',
    city: 'Singapore',
    country: 'Singapore',
    mapUrl: 'https://picsum.photos/seed/map-singapore/800/600'
  },
  Australia: {
    phone: '+61 2 8226 8888',
    address: '1 Bligh Street, Sydney, NSW 2000',
    city: 'Sydney',
    country: 'Australia',
    mapUrl: 'https://picsum.photos/seed/map-sydney/800/600'
  }
};

// --- Components ---

const Navbar = ({ currentLocale, setLocale }: { currentLocale: Locale, setLocale: (l: Locale) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localeMenuOpen, setLocaleMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-slate-50 border-b border-slate-200 py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-xs text-slate-600">
          <div className="flex items-center gap-4">
            <div className="relative">
              <button 
                onClick={() => setLocaleMenuOpen(!localeMenuOpen)}
                className="flex items-center gap-1 hover:text-brand transition-colors"
              >
                <Globe className="w-3 h-3" />
                <span>{LOCALES[currentLocale].country}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              <AnimatePresence>
                {localeMenuOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 bg-white shadow-xl rounded-lg border border-slate-100 py-2 min-w-[160px] z-50"
                  >
                    {(Object.keys(LOCALES) as Locale[]).map((l) => (
                      <button
                        key={l}
                        onClick={() => {
                          setLocale(l);
                          setLocaleMenuOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors ${currentLocale === l ? 'text-brand font-bold' : ''}`}
                      >
                        {LOCALES[l].country}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span>Engineers available 24/7</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="w-3 h-3" />
              <span>{LOCALES[currentLocale].phone}</span>
            </div>
            <a href="#" className="hover:text-brand transition-colors">Track your case</a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={`transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <div className="bg-navy p-1.5 rounded">
                <Database className="text-white w-6 h-6" />
              </div>
              <div className="leading-none">
                <span className="font-display font-bold text-xl tracking-tighter text-navy block">FIELDS</span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-slate-500">DATA RECOVERY</span>
              </div>
            </div>

            <ul className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-700">
              <li className="flex items-center gap-1 cursor-pointer hover:text-brand transition-colors">
                Services <ChevronDown className="w-4 h-4" />
              </li>
              <li className="flex items-center gap-1 cursor-pointer hover:text-brand transition-colors">
                RAID Recovery <ChevronDown className="w-4 h-4" />
              </li>
              <li className="cursor-pointer hover:text-brand transition-colors">
                Pricing
              </li>
              <li className="cursor-pointer hover:text-brand transition-colors">
                Emergency
              </li>
              <li className="cursor-pointer hover:text-brand transition-colors font-semibold text-brand">
                Contact
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-navy font-bold">
              <Phone className="w-4 h-4 text-brand" />
              <span>{LOCALES[currentLocale].phone}</span>
            </div>
            <button className="bg-brand hover:bg-brand-dark text-white px-6 py-2.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-brand/20">
              Free Evaluation <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              className="lg:hidden p-2 text-slate-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl p-6"
          >
            <ul className="space-y-4 text-lg font-medium">
              <li className="flex justify-between items-center">Services <ChevronRight className="w-4 h-4" /></li>
              <li className="flex justify-between items-center">RAID Recovery <ChevronRight className="w-4 h-4" /></li>
              <li>Pricing</li>
              <li>Emergency</li>
              <li className="text-brand">Contact</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const AboutHero = ({ locale }: { locale: Locale }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-24 overflow-hidden bg-[#F4F6F9]">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand/10 text-brand px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-6">
              <ShieldCheck className="w-3 h-3" />
              ISO Certified Data Recovery Lab
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl text-navy leading-[0.9] mb-8 font-display font-bold tracking-tighter">
              The Science of <br />
              <span className="text-brand italic">Recovery.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Since 2014, Fields Data Recovery has set the global standard for professional data retrieval. With labs in {LOCALES[locale].city} and across 4 continents, we combine advanced forensics with proprietary technology to recover what others can't.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-brand hover:bg-brand-dark text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-brand/20 transition-all flex items-center gap-2">
                Our Technology <ArrowRight className="w-4 h-4" />
              </button>
              <button className="bg-white border border-slate-200 hover:border-brand text-navy px-8 py-4 rounded-xl font-bold transition-all">
                View Certifications
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      {/* Abstract background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none hidden lg:block">
        <Database className="w-full h-full text-navy" />
      </div>
    </section>
  );
};

const GlobalOffices = ({ currentLocale }: { currentLocale: Locale }) => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-brand text-[10px] font-bold tracking-widest uppercase mb-4 block">Global Presence</span>
            <h2 className="text-4xl font-bold text-navy tracking-tighter">Our Regional Headquarters</h2>
          </div>
          <p className="text-slate-600 max-w-md">
            Strategic lab locations worldwide ensure rapid response and localized expertise for complex data recovery cases.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(Object.keys(LOCALES) as Locale[]).map((l) => (
            <div 
              key={l} 
              className={`bg-white p-8 rounded-3xl border transition-all duration-500 group ${currentLocale === l ? 'border-brand shadow-xl shadow-brand/5' : 'border-slate-100 hover:border-slate-300'}`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`p-3 rounded-xl ${currentLocale === l ? 'bg-brand text-white' : 'bg-slate-50 text-slate-400 group-hover:text-brand transition-colors'}`}>
                  <MapPin className="w-6 h-6" />
                </div>
                {currentLocale === l && (
                  <span className="bg-brand/10 text-brand text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded">Current Region</span>
                )}
              </div>
              <h3 className="text-xl font-bold text-navy mb-2">{LOCALES[l].city}, {l}</h3>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed min-h-[3rem]">
                {LOCALES[l].address}
              </p>
              <div className="space-y-3 pt-6 border-t border-slate-50">
                <div className="flex items-center gap-3 text-sm font-bold text-navy">
                  <Phone className="w-4 h-4 text-brand" />
                  {LOCALES[l].phone}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <Clock className="w-4 h-4" />
                  24/7 Emergency Support
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CertificationsStrip = () => {
  const certs = [
    { name: 'ISO 9001', desc: 'Quality Management' },
    { name: 'ISO 27001', desc: 'Information Security' },
    { name: 'ISO 45001', desc: 'Health & Safety' },
    { name: 'Class 100', desc: 'Clean Room Standard' },
    { name: 'ADISA', desc: 'IT Asset Disposal' }
  ];

  return (
    <div className="bg-navy py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {certs.map((cert, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white/10 rounded-lg flex items-center justify-center mb-2 border border-white/5">
                <ShieldCheck className="text-brand w-8 h-8" />
              </div>
              <span className="text-white text-[10px] font-bold tracking-widest uppercase">{cert.name}</span>
              <span className="text-slate-500 text-[8px] uppercase tracking-tighter">{cert.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CompanyStory = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand text-[10px] font-bold tracking-widest uppercase mb-4 block">Our Legacy</span>
            <h2 className="text-4xl md:text-5xl font-bold text-navy tracking-tighter mb-8 leading-tight">
              A Decade of Recovering <br />
              <span className="text-brand italic">What Matters Most.</span>
            </h2>
            <div className="space-y-6 text-slate-600 leading-relaxed">
              <p>
                Founded in 2014, Fields Data Recovery began with a single mission: to provide world-class data recovery services with complete transparency and a "No Data, No Fee" guarantee.
              </p>
              <p>
                What started as a small lab in London has grown into a global operation with state-of-the-art facilities in the USA, Europe, and Asia-Pacific. We have successfully recovered data from over 50,000 devices, ranging from single home drives to massive enterprise RAID arrays.
              </p>
              <p>
                Our commitment to security is unmatched. We are one of the few labs globally to hold both ISO 9001 and ISO 27001 certifications, ensuring your sensitive data is handled with the highest level of professional care.
              </p>
            </div>
          </motion.div>
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1000" 
                alt="Data Recovery Lab" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-brand p-8 rounded-3xl text-white shadow-2xl hidden md:block">
              <div className="text-4xl font-bold mb-1">99%</div>
              <div className="text-xs font-bold uppercase tracking-widest opacity-80">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LabSection = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand text-[10px] font-bold tracking-widest uppercase mb-4 block">The Facility</span>
          <h2 className="text-4xl font-bold text-navy tracking-tighter mb-6">ISO Class 5 Clean Room</h2>
          <p className="text-slate-600">
            Physical data recovery requires an environment free of microscopic dust particles. Our labs feature certified Class 100 (ISO 5) clean rooms, where air is filtered 300 times per hour.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Layers className="w-6 h-6" />,
              title: "HEPA Filtration",
              desc: "99.99% efficiency in removing particles larger than 0.3 microns."
            },
            {
              icon: <Zap className="w-6 h-6" />,
              title: "ESD Protection",
              desc: "Full anti-static flooring and workstations to protect sensitive electronics."
            },
            {
              icon: <Cpu className="w-6 h-6" />,
              title: "Proprietary Tools",
              desc: "Custom-built head replacement and platter swap hardware."
            }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-brand transition-all group">
              <div className="bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center text-brand mb-6 group-hover:bg-brand group-hover:text-white transition-colors">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-navy mb-3">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EngineerTeam = () => {
  const team = [
    { name: "Dr. Sarah Chen", role: "Head of RAID Recovery", bio: "15+ years experience in complex server architectures." },
    { name: "Marcus Thorne", role: "Senior Physical Engineer", bio: "Specialist in microscopic head replacement and platter swaps." },
    { name: "Elena Rodriguez", role: "Forensic Specialist", bio: "Expert in encrypted volume recovery and logical corruption." }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-brand text-[10px] font-bold tracking-widest uppercase mb-4 block">Expertise</span>
            <h2 className="text-4xl font-bold text-navy tracking-tighter">Meet the Engineers</h2>
          </div>
          <p className="text-slate-600 max-w-md">
            Our team consists of the world's leading experts in data forensics and electronic engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {team.map((member, i) => (
            <div key={i} className="group">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden mb-6 relative">
                <img 
                  src={`https://i.pravatar.cc/600?u=${member.name}`} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <h3 className="text-xl font-bold text-navy mb-1">{member.name}</h3>
              <div className="text-brand text-xs font-bold uppercase tracking-widest mb-3">{member.role}</div>
              <p className="text-sm text-slate-500 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
const Footer = ({ locale }: { locale: Locale }) => {

  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-navy p-1.5 rounded">
                <Database className="text-white w-6 h-6" />
              </div>
              <div className="leading-none">
                <span className="font-display font-bold text-xl tracking-tighter text-white block">FIELDS</span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-slate-500">DATA RECOVERY</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-8">
              World-class professional data recovery services for businesses and individuals. ISO certified, 24/7 on-call engineers.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-brand" /> {LOCALES[locale].phone}</div>
              <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-brand" /> help@fieldsdata.co.uk</div>
              <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-brand" /> {LOCALES[locale].city}, {LOCALES[locale].country}</div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Services</h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-brand transition-colors cursor-pointer">Hard Drive Recovery</li>
              <li className="hover:text-brand transition-colors cursor-pointer">SSD Recovery</li>
              <li className="hover:text-brand transition-colors cursor-pointer">RAID Recovery</li>
              <li className="hover:text-brand transition-colors cursor-pointer">Server Recovery</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">RAID Levels</h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-brand transition-colors cursor-pointer">RAID 0, 1, 5, 6</li>
              <li className="hover:text-brand transition-colors cursor-pointer">RAID 10, 50, 60</li>
              <li className="hover:text-brand transition-colors cursor-pointer">NAS / SAN</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Company</h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-brand transition-colors cursor-pointer">About Us</li>
              <li className="hover:text-brand transition-colors cursor-pointer">Pricing</li>
              <li className="hover:text-brand transition-colors cursor-pointer">Case Studies</li>
              <li className="hover:text-brand transition-colors cursor-pointer">Track Your Case</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-10 flex flex-wrap justify-between items-center gap-6">
          <div className="flex flex-wrap gap-4 text-[10px] font-bold uppercase tracking-widest">
            {(Object.keys(LOCALES) as Locale[]).map((l, i) => (
              <span key={i} className={`flex items-center gap-1.5 hover:text-white cursor-pointer transition-colors ${locale === l ? 'text-white' : ''}`}>
                <span className={`w-3 h-2 ${locale === l ? 'bg-brand' : 'bg-slate-800'}`}></span> {l}
              </span>
            ))}
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest">
            © 2026 Fields Data Recovery. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [locale, setLocale] = useState<Locale>('UK');

  return (
    <div className="min-h-screen selection:bg-brand selection:text-white">
      <Navbar currentLocale={locale} setLocale={setLocale} />
      <main>
        <AboutHero locale={locale} />
        <CertificationsStrip />
        <CompanyStory />
        <LabSection />
        <EngineerTeam />
        <GlobalOffices currentLocale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
