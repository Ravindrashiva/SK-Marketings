import React, { useRef } from "react";
import { 
  Target, Eye, Award, ShieldCheck, Heart, 
  Globe, ArrowUpRight, Sparkles, Share2, Zap, Shield, TrendingUp,
  Layers, BarChart as ChartIcon, MousePointerClick, Calendar, CheckCircle2,
  ChevronRight, MoveRight
} from "lucide-react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const RevealSection = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

const About = () => {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const coreValues = [
    { title: "Integrity", icon: <ShieldCheck size={24} />, desc: "Auditable transparency in every strategy.", color: "from-emerald-400 to-teal-500", shadow: "shadow-emerald-100" },
    { title: "Focus", icon: <Heart size={24} />, desc: "Engineering for long-term success.", color: "from-rose-400 to-pink-500", shadow: "shadow-rose-100" },
    { title: "Innovation", icon: <Zap size={24} />, desc: "Automating legacy bottlenecks.", color: "from-amber-400 to-orange-500", shadow: "shadow-amber-100" },
    { title: "Excellence", icon: <Award size={24} />, desc: "Clinical precision in every execution.", color: "from-blue-400 to-indigo-500", shadow: "shadow-blue-100" },
    { title: "Unity", icon: <Share2 size={24} />, desc: "Working as a team extension.", color: "from-violet-400 to-purple-500", shadow: "shadow-purple-100" }
  ];

  return (
    <div className="bg-[#FCFDFF] min-h-screen font-sans selection:bg-[#2B63EC] selection:text-white relative overflow-hidden">
      
      {/* 🌌 LAYERED ADAPTIVE BACKGROUND */}
      <motion.div style={{ y: yBg }} className="fixed inset-0 z-0 pointer-events-none">
        {/* The Mesh Gradients */}
        <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] bg-[#FFD1E3]/25 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute top-[5%] left-[-10%] w-[70%] h-[70%] bg-[#D6E6FF]/50 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-5%] right-[5%] w-[40%] h-[40%] bg-[#E0F2F1]/40 blur-[110px] rounded-full" />
        
        {/* Subtle Dashboard Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03] rotate-12 scale-150" 
             style={{ backgroundImage: `linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)`, backgroundSize: '60px 60px' }} />
      </motion.div>

      <div className="relative z-10">
        
        {/* 🎬 ELITE HERO SECTION */}
        <section className="min-h-screen flex flex-col lg:flex-row items-center px-6 lg:px-24 pt-32 pb-12 gap-20">
          <div className="lg:w-3/5 space-y-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/60 backdrop-blur-md border border-white shadow-sm"
            >
              <div className="w-2 h-2 rounded-full bg-[#2B63EC] animate-ping" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Digital Transformation 2.0</span>
            </motion.div>
            
            <h1 className="text-7xl md:text-[10rem] font-black text-slate-900 tracking-tighter leading-[0.8] uppercase italic">
              Scale <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#17978B] via-[#2B63EC] to-[#6366F1] not-italic">Smarter.</span>
            </h1>

            <p className="max-w-xl text-slate-500 text-xl md:text-2xl font-medium leading-relaxed">
              We deconstruct legacy bottlenecks and rebuild your brand with <span className="text-slate-900 font-bold underline decoration-[#17978B]/30 decoration-4">clinical marketing precision.</span>
            </p>

            <div className="flex flex-wrap gap-6">
              <button className="group px-12 py-6 bg-[#0F172A] text-white rounded-full font-bold uppercase tracking-widest text-[11px] shadow-2xl hover:bg-[#2B63EC] transition-all flex items-center gap-4">
                Begin Audit <MoveRight className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>

          {/* Hero Image with "Floating Frame" effect */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }}
            className="lg:w-2/5 relative"
          >
            <div className="relative rounded-[4rem] p-4 bg-white/40 backdrop-blur-3xl border border-white/50 shadow-2xl shadow-slate-200/50">
              <div className="rounded-[3rem] overflow-hidden aspect-[4/5] relative group">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2000" 
                  alt="Architecture" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0F172A]/40 to-transparent opacity-60" />
              </div>
            </div>
            
            {/* Real-time Stat Widget */}
            <motion.div 
              animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute -top-10 -right-4 p-8 bg-[#0F172A] text-white rounded-[2.5rem] shadow-2xl z-20 border border-white/10"
            >
               <TrendingUp className="text-[#17978B] mb-4" size={32} />
               <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Avg. Expansion</p>
               <h4 className="text-3xl font-black italic">4.2x</h4>
            </motion.div>
          </motion.div>
        </section>

        {/* 🌈 BENTO CORE VALUES (Enhanced Colorful Grids) */}
        <RevealSection>
          <section className="max-w-7xl mx-auto px-6 mb-48">
            <div className="flex flex-col items-center text-center mb-24">
              <span className="text-[#17978B] font-black uppercase tracking-[0.5em] text-[10px] mb-4">Our Foundations</span>
              <h2 className="text-6xl font-black text-slate-900 uppercase tracking-tighter italic">Core Values</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {coreValues.map((v, i) => (
                <motion.div 
                  key={i} whileHover={{ y: -12 }}
                  className={`relative p-1 rounded-[3rem] bg-gradient-to-b ${v.color} group transition-all duration-500`}
                >
                  <div className="bg-white h-full w-full rounded-[2.9rem] p-10 flex flex-col items-center text-center">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${v.color} text-white mb-8 group-hover:rotate-[360deg] transition-transform duration-700 shadow-lg ${v.shadow}`}>
                      {v.icon}
                    </div>
                    <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter mb-4 italic">
                      {v.title}
                    </h3>
                    <p className="text-slate-500 text-xs font-bold leading-relaxed opacity-80">
                      {v.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </RevealSection>

        {/* 🎯 MISSION & VISION (High-Contrast Layering) */}
        <RevealSection>
          <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 mb-48">
            <div className="group p-16 rounded-[4.5rem] bg-white border-2 border-slate-50 shadow-2xl shadow-slate-200/50 relative overflow-hidden transition-all hover:border-[#17978B]/20">
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center text-[#17978B] mb-10 group-hover:scale-110 transition-transform">
                  <Target size={32} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-6 italic">The Mission</h2>
                <p className="text-slate-500 text-lg leading-relaxed font-medium">
                  Transforming local manufacturing into global brands via <span className="text-[#17978B] font-bold">ServiceNow automation</span> and surgical marketing audits.
                </p>
              </div>
              <div className="absolute -right-20 -bottom-20 text-[#17978B]/5 group-hover:text-[#17978B]/10 transition-colors">
                <Target size={400} />
              </div>
            </div>

            <div className="group p-16 rounded-[4.5rem] bg-[#0F172A] text-white shadow-2xl relative overflow-hidden transition-all hover:scale-[1.02]">
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center text-[#2B63EC] mb-10 group-hover:scale-110 transition-transform">
                  <Eye size={32} />
                </div>
                <h2 className="text-4xl font-black uppercase tracking-tighter mb-6 italic">The Vision</h2>
                <p className="text-slate-300 text-lg leading-relaxed font-medium">
                  Architecting the digital renaissance for <span className="text-[#2B63EC] font-bold">1,000+ Indian leaders</span> by 2030, setting the standard for global exports.
                </p>
              </div>
              <div className="absolute -right-20 -bottom-20 text-white/5 group-hover:text-white/10 transition-colors">
                <Eye size={400} />
              </div>
            </div>
          </section>
        </RevealSection>

        {/* 📅 ELITE BOOKING BENTO */}
        <RevealSection>
          <section className="max-w-7xl mx-auto px-6 mb-48">
            <div className="bg-slate-900 rounded-[5rem] p-2 relative overflow-hidden group">
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2B63EC]/20 blur-[120px] rounded-full" />
              
              <div className="bg-[#0F172A] rounded-[4.8rem] p-16 md:p-24 relative z-10 border border-white/5 flex flex-col lg:flex-row items-center justify-between gap-16">
                <div className="max-w-2xl text-center lg:text-left">
                  <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-10 italic">
                    Ready to <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#17978B] to-[#2B63EC]">Execute?</span>
                  </h2>
                  <p className="text-slate-400 text-xl font-medium mb-12">Claim your comprehensive 360° growth audit.</p>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                    {["ROI Driven", "Tech First", "Global Ready"].map((tag, idx) => (
                      <span key={idx} className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-xs font-black text-[#17978B] uppercase tracking-widest">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="group relative px-16 py-8 bg-white text-[#0F172A] rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-[12px] hover:scale-105 transition-all shadow-2xl overflow-hidden">
                  <span className="relative z-10 flex items-center gap-4">
                    Book Consultation <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#17978B]/20 to-[#2B63EC]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>
            </div>
          </section>
        </RevealSection>

      </div>
    </div>
  );
};

export default About;