import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play, Users, Crown, Music, Sparkles, ChevronRight, Menu, X, ArrowRight, Star, Shield, Zap } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Crown className="w-8 h-8 text-royal-gold" />
          <span className="font-serif font-bold text-2xl tracking-wider text-white">LEGASI MAHKOTA</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">About</a>
          <a href="#the-crown-palace" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">The Crown Palace</a>
          <a href="#experience" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Experience</a>
          <a href="#community" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Community</a>
          <button className="bg-royal-purple hover:bg-royal-purple-light text-white px-6 py-2 rounded-full font-medium transition-all duration-300 shadow-[0_0_15px_rgba(123,44,191,0.5)] hover:shadow-[0_0_25px_rgba(157,78,221,0.8)]">
            Play Now
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass-panel border-t border-white/10 p-6 flex flex-col gap-4">
          <a href="#about" className="text-lg font-medium text-gray-300 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a href="#the-crown-palace" className="text-lg font-medium text-gray-300 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>The Crown Palace</a>
          <a href="#experience" className="text-lg font-medium text-gray-300 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>Experience</a>
          <a href="#community" className="text-lg font-medium text-gray-300 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>Community</a>
          <button className="bg-royal-purple text-white px-6 py-3 rounded-full font-medium mt-4">
            Play Now
          </button>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-dark-bg z-10" />
        <img 
          src="https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Nightclub Background" 
          className="w-full h-full object-cover opacity-40 blur-[2px]"
          referrerPolicy="no-referrer"
        />
        {/* Neon Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-royal-purple/30 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-royal-gold/20 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 border-royal-gold/30"
        >
          <Sparkles className="w-4 h-4 text-royal-gold" />
          <span className="text-sm font-medium tracking-widest uppercase text-royal-gold-light">Legasi Mahkota Presents</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
        >
          Enter the Kingdom <br />
          <span className="text-gradient-purple italic pr-2">of Nightlife</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 font-light"
        >
          Experience the ultimate luxury social hangout on Roblox. Claim your VIP status, vibe to the music, and build your legacy in The Crown Palace.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <button className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg overflow-hidden transition-transform hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-r from-royal-gold-light to-royal-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center justify-center gap-2">
              <Play className="w-5 h-5 fill-current" /> Play Now
            </span>
          </button>
          <button className="px-8 py-4 rounded-full font-bold text-lg glass-panel hover:bg-white/10 transition-colors flex items-center justify-center gap-2 border border-white/20">
            <Users className="w-5 h-5" /> Join Community
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Building Digital <span className="text-gradient-gold">Royalty</span></h2>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Legasi Mahkota is a premium game production studio dedicated to crafting immersive, high-end experiences on Roblox. We don't just build games; we architect digital empires where players can express themselves, socialize, and experience luxury.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Our vision is to redefine social gaming by blending stunning aesthetics, exclusive VIP mechanics, and vibrant community-driven events.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-royal-purple/20 flex items-center justify-center border border-royal-purple/50">
                <Crown className="text-royal-purple-light w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white">Premium Quality</h4>
                <p className="text-sm text-gray-500">Uncompromising visual fidelity</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden relative glass-panel p-2">
              <img 
                src="https://images.unsplash.com/photo-1578736641330-3155e606cd40?q=80&w=2070&auto=format&fit=crop" 
                alt="Studio Vision" 
                className="w-full h-full object-cover rounded-xl opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-royal-purple/40 to-transparent mix-blend-overlay rounded-xl" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-8 -left-8 glass-panel p-6 rounded-2xl animate-[float_6s_ease-in-out_infinite]">
              <div className="text-4xl font-serif font-bold text-royal-gold mb-1">1M+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider font-medium">Expected Players</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeaturedProject = () => {
  const features = [
    { icon: <Users className="w-6 h-6" />, title: "Social Hangout", desc: "Meet elite players in a high-end environment." },
    { icon: <Crown className="w-6 h-6" />, title: "VIP Lifestyle", desc: "Unlock exclusive areas, roles, and perks." },
    { icon: <Music className="w-6 h-6" />, title: "Music & Events", desc: "Live DJ sets and synchronized light shows." },
    { icon: <Sparkles className="w-6 h-6" />, title: "Roleplay", desc: "Immerse yourself in status-driven interactions." },
  ];

  return (
    <section id="the-crown-palace" className="py-24 relative bg-dark-surface border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-royal-purple-light font-medium tracking-widest uppercase text-sm mb-2 block">Flagship Experience</span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6">The Crown Palace</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">A luxury, immersive social nightclub hangout experience. Step past the velvet rope and into a world of prestige.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8 relative rounded-3xl overflow-hidden group"
          >
            <img 
              src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop" 
              alt="The Crown Palace Gameplay" 
              className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="text-3xl font-serif font-bold mb-2">The Main Floor</h3>
              <p className="text-gray-300 mb-6 max-w-lg">Where the energy peaks. Experience state-of-the-art lighting and sound design in Roblox's most detailed nightclub.</p>
              <button className="bg-royal-gold text-black px-6 py-3 rounded-full font-bold hover:bg-royal-gold-light transition-colors flex items-center gap-2">
                Enter The Crown Palace <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-6 rounded-2xl hover:bg-white/5 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-dark-bg flex items-center justify-center mb-4 text-royal-purple-light group-hover:text-royal-gold transition-colors border border-white/10">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-royal-purple-dark via-transparent to-transparent blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 md:order-1 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1574096079513-d8259312b78a?q=80&w=1935&auto=format&fit=crop" alt="VIP Area" className="rounded-2xl w-full h-64 object-cover mt-8" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1545128485-c400e7702796?q=80&w=2070&auto=format&fit=crop" alt="DJ Booth" className="rounded-2xl w-full h-64 object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Feel the <span className="text-gradient-purple">Atmosphere</span></h2>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              The bass reverberates through the floor. Neon lights slice through the haze. You're surrounded by the elite of Roblox. This isn't just a game; it's a statement.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Whether you're holding court in the VIP lounge, commanding the dance floor, or networking at the bar, The Crown Palace offers an unparalleled sensory experience.
            </p>
            
            <ul className="space-y-4">
              {['Dynamic Lighting System', 'Spatial Audio Design', 'Exclusive Emotes & Animations'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <div className="w-6 h-6 rounded-full bg-royal-gold/20 flex items-center justify-center">
                    <Shield className="w-3 h-3 text-royal-gold" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section id="community" className="py-24 bg-dark-surface border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Join the <span className="text-gradient-gold">Elite</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Our community is growing fast. Don't miss out on exclusive events, giveaways, and sneak peeks.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { stat: "50K+", label: "Discord Members" },
            { stat: "100K+", label: "Favorites" },
            { stat: "95%", label: "Positive Rating" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 rounded-2xl text-center border-t border-royal-purple/30"
            >
              <div className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">{item.stat}</div>
              <div className="text-royal-purple-light font-medium uppercase tracking-wider text-sm">{item.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="bg-[#5865F2] hover:bg-[#4752C4] text-white px-8 py-4 rounded-full font-bold text-lg transition-colors flex items-center gap-3 shadow-[0_0_20px_rgba(88,101,242,0.4)]">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>
            Join Discord Community
          </button>
        </div>
      </div>
    </section>
  );
};

const Roadmap = () => {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">The <span className="text-gradient-purple">Roadmap</span></h2>
            <p className="text-gray-400 text-lg max-w-xl">Expanding the Mahkota Universe. Here's a glimpse into the future of our digital empire.</p>
          </div>
          <button className="text-royal-gold hover:text-royal-gold-light font-medium flex items-center gap-2 transition-colors">
            View Full Roadmap <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { phase: "Phase 1", title: "The Grand Opening", desc: "Launch of The Crown Palace, initial VIP tiers, and core social features.", status: "Live" },
            { phase: "Phase 2", title: "The Royal Casino", desc: "Introduction of high-stakes mini-games, exclusive rewards, and penthouse suites.", status: "In Development" },
            { phase: "Phase 3", title: "Mahkota Fashion", desc: "Custom UGC clothing line, runway events, and brand collaborations.", status: "Upcoming" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 rounded-2xl relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-1 ${item.status === 'Live' ? 'bg-royal-gold' : item.status === 'In Development' ? 'bg-royal-purple' : 'bg-gray-600'}`} />
              <div className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-2">{item.phase}</div>
              <h3 className="text-2xl font-serif font-bold mb-4">{item.title}</h3>
              <p className="text-gray-400 mb-6">{item.desc}</p>
              <div className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                item.status === 'Live' ? 'bg-royal-gold/20 text-royal-gold border border-royal-gold/30' : 
                item.status === 'In Development' ? 'bg-royal-purple/20 text-royal-purple-light border border-royal-purple/30' : 
                'bg-white/5 text-gray-400 border border-white/10'
              }`}>
                {item.status}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?q=80&w=2029&auto=format&fit=crop" 
          alt="Nightclub Crowd" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-royal-purple-dark/40 to-dark-bg" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <Crown className="w-16 h-16 text-royal-gold mx-auto mb-6" />
        <h2 className="font-serif text-5xl md:text-7xl font-bold mb-6">Start Your <span className="text-gradient-gold">Night</span></h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          The velvet rope is lifted. Your VIP table is waiting. Join thousands of players in the most exclusive experience on Roblox.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-10 py-5 bg-royal-gold text-black rounded-full font-bold text-xl hover:bg-royal-gold-light transition-colors shadow-[0_0_30px_rgba(255,215,0,0.3)] hover:shadow-[0_0_40px_rgba(255,215,0,0.5)] flex items-center justify-center gap-2">
            <Play className="w-6 h-6 fill-current" /> Play The Crown Palace
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <Crown className="w-6 h-6 text-royal-gold" />
            <span className="font-serif font-bold text-xl tracking-wider text-white">LEGASI MAHKOTA</span>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Discord</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Roblox Group</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Legasi Mahkota Studio. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Not affiliated with Roblox Corporation.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white font-sans selection:bg-royal-purple selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <FeaturedProject />
      <Experience />
      <SocialProof />
      <Roadmap />
      <CTA />
      <Footer />
    </div>
  );
}
