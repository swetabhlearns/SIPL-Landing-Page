/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Menu, 
  X, 
  ChevronRight,
  Plane,
  Shield,
  Target,
  Leaf,
  Instagram,
  Twitter,
  Linkedin,
  Youtube
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-6 left-0 right-0 z-50 flex justify-center px-6 transition-all duration-500 ${isScrolled ? 'top-2' : 'top-6'}`}>
      <div className="glass-nav border border-white/20 rounded-full px-8 py-3.5 flex justify-between items-center w-full max-w-5xl shadow-xl">
        <div className="text-lg font-display font-medium text-white tracking-tight">Samridhi Informatics</div>
        <div className="hidden md:flex items-center gap-x-10">
          {['Solutions', 'Technology', 'Company', 'Insights'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-sm font-medium text-white/70 hover:text-white transition-all duration-300"
            >
              {item}
            </a>
          ))}
        </div>
        <button className="bg-white text-primary px-6 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all duration-300 btn-interact">
          Get In Touch
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center pt-24 overflow-hidden">
      <div className="absolute inset-0">
        <img 
          alt="Industrial Drone" 
          className="w-full h-full object-cover brightness-[0.6]" 
          src="https://picsum.photos/seed/drone-sky/1920/1080"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <h1 className="text-7xl md:text-[11vw] font-display font-medium text-white leading-[0.8] tracking-tighter mb-16">
            A New Era of <br/>Drones
          </h1>
          <div className="flex flex-col md:flex-row md:items-end gap-12">
            <div className="flex-1">
              <p className="text-lg md:text-2xl text-white/90 leading-relaxed mb-12 max-w-2xl font-medium">
                Revolutionizing industries through precision robotics, advanced sensor integration, and data-driven aerial solutions.
              </p>
              <button className="bg-white text-on-surface px-10 py-5 rounded-sm font-medium text-sm uppercase tracking-widest hover:bg-slate-100 transition-all btn-interact flex items-center gap-2">
                Explore Our Solutions <ChevronRight size={18} />
              </button>
            </div>
            <div className="hidden lg:block w-1/3">
              <p className="text-sm text-white/70 leading-relaxed border-l border-white/30 pl-8">
                Unmatched speed. Absolute stability. The future of autonomous flight is here with the brand new Samridhi ecosystem.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ValuesGrid = () => {
  const values = [
    { id: '01', title: 'Innovation', desc: "Pushing the boundaries of what's possible in autonomous flight technology.", icon: Plane },
    { id: '02', title: 'Sustainability', desc: 'Eco-conscious manufacturing and energy-efficient aerial operations.', icon: Leaf },
    { id: '03', title: 'Precision', desc: 'Millimeter-level accuracy in mapping and structural surveillance data.', icon: Target },
    { id: '04', title: 'Security', desc: 'Military-grade encryption and secure data handling for all missions.', icon: Shield },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-100 border border-slate-100">
            {values.map((v) => (
              <motion.div 
                key={v.id}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                className="p-12 bg-white hover:bg-primary group cursor-default transition-all duration-500 border border-transparent hover:border-primary"
              >
                <div className="text-xs font-medium text-primary mb-2 group-hover:text-white transition-colors">{v.id} ———</div>
                <h3 className="text-2xl font-display font-medium mb-4 group-hover:text-white transition-colors">{v.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed font-medium group-hover:text-white/90 transition-colors">{v.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div 
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.95 }}
            viewport={{ once: true }}
            className="relative overflow-hidden group rounded-sm"
          >
            <img 
              alt="Drone Tech" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              src="https://picsum.photos/seed/drone-tech/1000/1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section className="py-32 bg-primary text-white">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -30 }}
            viewport={{ once: true }}
            className="relative group overflow-hidden rounded-sm"
          >
            <img 
              alt="Aerial Photography" 
              className="w-full h-[500px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              src="https://picsum.photos/seed/aerial-view/1000/1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 30 }}
            viewport={{ once: true }}
            className="p-8 md:p-12"
          >
            <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight mb-8">Services For Producing Aerial Photography And Videos</h2>
            <div className="flex gap-12 mb-12">
              <div>
                <div className="text-4xl font-display font-medium mb-1">4K</div>
                <div className="text-xs uppercase tracking-widest text-white/60 font-medium">Resolution</div>
              </div>
              <div>
                <div className="text-4xl font-display font-medium mb-1">1000+</div>
                <div className="text-xs uppercase tracking-widest text-white/60 font-medium">Projects</div>
              </div>
              <div>
                <div className="text-4xl font-display font-medium mb-1">6+</div>
                <div className="text-xs uppercase tracking-widest text-white/60 font-medium">Years XP</div>
              </div>
            </div>
            <button className="bg-white text-primary px-10 py-4 rounded-sm font-medium text-sm uppercase tracking-widest hover:bg-slate-100 transition-all btn-interact">
              Learn More
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      date: 'May 1, 2023',
      title: 'Aerial Car Photography',
      desc: 'This portfolio showcases cars from a unique aerial perspective, captured by drones. It includes shots of cars on the road and in scenic locations.',
      img: 'https://picsum.photos/seed/car-drone/1000/800'
    },
    {
      date: 'April 30, 2023',
      title: 'Drone Filmography',
      desc: 'Drone Filmography highlights the potential of drones to capture stunning footage that allows filmmakers to tell stories in new and innovative ways.',
      img: 'https://picsum.photos/seed/film-drone/1000/800',
      reverse: true
    },
    {
      date: 'April 25, 2023',
      title: 'Wedding Moments',
      desc: "This portfolio presents a collection of memorable moments from weddings captured by drones. These shots offer a bird's eye view of the special moments.",
      img: 'https://picsum.photos/seed/wedding-drone/1000/800'
    }
  ];

  return (
    <section className="py-32 bg-white" id="solutions">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-primary font-medium text-xs uppercase tracking-widest block mb-4">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight">Our Recent Work</h2>
          </div>
          <button className="bg-primary text-white px-8 py-3 rounded-sm font-medium text-sm uppercase tracking-widest hover:bg-opacity-90 transition-all btn-interact">
            View More
          </button>
        </div>
        <div className="space-y-12">
          {projects.map((p, i) => (
            <motion.div 
              key={i}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 40 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center overflow-hidden cursor-pointer group`}
            >
              <div className={`p-12 lg:p-16 bg-slate-50 hover:bg-primary border border-slate-100 rounded-sm transition-all duration-500 ${p.reverse ? 'lg:order-2' : ''}`}>
                <span className="text-on-surface-variant/60 group-hover:text-white/60 font-medium text-xs uppercase tracking-widest block mb-4">{p.date}</span>
                <h3 className="text-3xl font-display font-medium mb-6 group-hover:text-white transition-colors">{p.title}</h3>
                <p className="text-on-surface-variant group-hover:text-white/80 text-lg leading-relaxed mb-8 max-w-lg transition-colors">
                  {p.desc}
                </p>
                <a href="#" className="inline-flex items-center gap-4 text-sm font-medium uppercase tracking-widest transition-colors group-hover:text-white">
                  View More
                  <ChevronRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
              <div className={`overflow-hidden h-[400px] lg:h-[500px] rounded-sm ${p.reverse ? 'lg:order-1' : ''}`}>
                <img 
                  alt={p.title} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" 
                  src={p.img}
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VisionMission = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-primary text-white">
      <div className="px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.9 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-[100px] opacity-50"></div>
          <img 
            alt="Vision" 
            className="rounded-2xl shadow-2xl relative z-10 w-full h-[600px] object-cover border border-white/10" 
            src="https://picsum.photos/seed/future-tech/1000/1200"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="space-y-16">
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
          >
            <h4 className="text-white/60 uppercase tracking-widest font-medium text-sm mb-4">Our Vision</h4>
            <h2 className="text-4xl md:text-5xl font-display font-medium mb-6 tracking-tight">Democratizing the Skies through Innovation</h2>
            <p className="text-xl text-white/80 leading-relaxed font-medium">To be the global catalyst for aerial intelligence, creating a world where autonomous flight enhances human potential and industrial safety across every continent.</p>
          </motion.div>
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white/60 uppercase tracking-widest font-medium text-sm mb-4">Our Mission</h4>
            <h2 className="text-4xl md:text-5xl font-display font-medium mb-6 tracking-tight">Precision Engineering for a Greener Future</h2>
            <p className="text-xl text-white/80 leading-relaxed font-medium">We engineer sovereign drone ecosystems that prioritize data security, operational excellence, and environmental stewardship, delivering actionable insights from above.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const TechSection = () => {
  return (
    <section className="py-32 bg-slate-50" id="technology">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -30 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="mb-16">
              <span className="text-primary font-medium text-xs uppercase tracking-widest block mb-4">New Technology</span>
              <h2 className="text-4xl md:text-5xl font-display font-medium mb-8 tracking-tight">Explore The World From A New Perspective</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed mb-10 font-medium">Unleash your creativity with our drone equipment and services. We provide end-to-end aerial solutions for modern enterprise needs.</p>
              <div className="space-y-6">
                {['Great Experience', 'Remote Control'].map((item) => (
                  <a 
                    key={item}
                    href="#" 
                    className="flex items-center justify-between py-5 px-6 border border-slate-200 group hover-card-blue transition-all duration-300 rounded-sm"
                  >
                    <span className="text-lg font-medium transition-colors">{item}</span>
                    <ChevronRight size={20} className="group-hover:translate-x-2 transition-all" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 30 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <img 
              alt="Tech" 
              className="w-full h-[600px] object-cover grayscale rounded-sm" 
              src="https://picsum.photos/seed/remote-control/1000/1200"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Collaborations = () => {
  const logos = ['Zendesk', 'Bitbucket', 'Intercom', 'Postmark'];
  return (
    <section className="py-24 bg-white">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-primary font-medium text-xs uppercase tracking-widest block mb-4">Collaborations</span>
          <h2 className="text-3xl font-display font-medium tracking-tight">Trusted By Industry Leaders</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {logos.map((logo) => (
            <div key={logo} className="bg-slate-50 p-12 flex items-center justify-center rounded-sm hover:bg-slate-100 transition-colors cursor-default">
              <span className="text-2xl font-display font-medium text-on-surface opacity-60">{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-32 bg-primary text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 flex items-center justify-center">
        <Plane size={600} className="rotate-45" />
      </div>
      <motion.div 
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 30 }}
        viewport={{ once: true }}
        className="px-6 md:px-12 max-w-4xl mx-auto relative z-10"
      >
        <div className="text-xs font-medium uppercase tracking-[0.4em] mb-10 text-white/60">Samridhi Informatics</div>
        <h2 className="text-5xl md:text-7xl font-display font-medium tracking-tight mb-8">Let's cooperate together</h2>
        <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-medium">Experience heightened speed, improved stability, and a complete suite of features for your next aerial mission.</p>
        <button className="bg-white text-primary px-12 py-5 rounded-sm font-medium text-sm uppercase tracking-widest hover:bg-slate-100 transition-all shadow-2xl btn-interact">
          Get a Free Quote
        </button>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary text-white/60 py-16 border-t border-white/10">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-8 md:mb-0">
          <div className="text-xl font-display font-medium text-white mb-2">Samridhi Informatics</div>
          <p className="text-xs font-medium">© 2024 Samridhi Informatics. All Rights Reserved. <a href="#" className="underline ml-2 hover:text-white">Licensing</a></p>
        </div>
        <div className="flex flex-wrap justify-center gap-10 text-xs font-medium uppercase tracking-[0.2em]">
          {[
            { name: 'LinkedIn', icon: Linkedin },
            { name: 'YouTube', icon: Youtube },
            { name: 'Instagram', icon: Instagram },
            { name: 'Twitter', icon: Twitter }
          ].map((social) => (
            <a key={social.name} href="#" className="hover:text-white transition-colors flex items-center gap-2">
              <social.icon size={14} />
              {social.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ValuesGrid />
        <Services />
        <Portfolio />
        <VisionMission />
        <TechSection />
        <Collaborations />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

