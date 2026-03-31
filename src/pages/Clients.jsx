import React from "react";
import { motion } from "framer-motion";
import { 
  Rocket, Heart, GraduationCap, Briefcase, 
  ArrowUpRight, Globe2, ShieldCheck, CheckCircle2,
  MapPin, Globe, Star
} from "lucide-react";

const RevealSection = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const Clients = () => {
  const categories = [
    { 
      name: "MSMEs & Startups", 
      icon: <Rocket size={24}/>, 
      color: "bg-emerald-600/80", 
      accent: "group-hover:border-emerald-400",
      img: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      name: "Healthcare", 
      icon: <Heart size={24}/>, 
      color: "bg-blue-600/80", 
      accent: "group-hover:border-blue-400",
      img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      name: "Educational Institutions", 
      icon: <GraduationCap size={24}/>, 
      color: "bg-violet-600/80", 
      accent: "group-hover:border-violet-400",
      img: "https://images.unsplash.com/photo-1523050335392-9affa0d2421b?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      name: "Corporate & Enterprises", 
      icon: <Briefcase size={24}/>, 
      color: "bg-indigo-600/80", 
      accent: "group-hover:border-indigo-400",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" 
    },
  ];

  const countries = ["India", "Germany", "UAE", "Saudi Arabia", "USA"];

  return (
    <div className="relative bg-white text-slate-900 py-24 px-6 lg:px-24 overflow-hidden font-sans">
      
      {/* 🌸 BACKGROUND GLOWS */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-5%] left-[-10%] w-[800px] h-[800px] bg-pink-100/40 blur-[140px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[700px] h-[700px] bg-blue-100/30 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* 🏆 HEADER & GEOGRAPHIC REACH */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-24 gap-12">
          <div className="lg:w-1/2">
            <RevealSection>
              <div className="flex items-center gap-3 mb-6">
                 <span className="w-12 h-[2px] bg-[#17978B]" />
                 <span className="text-[#17978B] font-black uppercase tracking-[0.3em] text-[10px]">Strategic Presence</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black tracking-tight leading-[1.1] mb-8 text-[#0F172A]">
                Global Strategy. <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#17978B] to-[#2B63EC]">Local Impact.</span>
              </h2>
            </RevealSection>
          </div>

          <div className="lg:w-1/2 w-full">
            <RevealSection delay={0.2}>
               <div className="bg-white/60 backdrop-blur-2xl border border-white p-8 rounded-[3rem] shadow-2xl">
                  <div className="flex items-center gap-2 mb-6">
                    <Globe size={18} className="text-[#2B63EC]" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Geographic Reach</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {countries.map((country) => (
                      <div key={country} className="px-5 py-2 bg-white border border-slate-100 rounded-full text-xs font-bold text-slate-800 shadow-sm flex items-center gap-2">
                        <MapPin size={12} className="text-[#17978B]" /> {country}
                      </div>
                    ))}
                  </div>
               </div>
            </RevealSection>
          </div>
        </div>

        {/* 💎 IMAGE-BACKED COLORFUL GRIDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-40">
          {categories.map((item, i) => (
            <RevealSection key={i} delay={i * 0.1}>
              <div className={`group relative h-[450px] rounded-[3rem] overflow-hidden border-4 border-white shadow-2xl transition-all duration-700 hover:-translate-y-4 ${item.accent}`}>
                
                {/* Background Image */}
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100" 
                />
                
                {/* Vibrant Color Overlay */}
                <div className={`absolute inset-0 ${item.color} mix-blend-multiply opacity-90 group-hover:opacity-40 transition-opacity duration-700`} />
                
                {/* Bottom Shadow Gradient for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                {/* Card Content */}
                <div className="relative z-10 flex flex-col h-full justify-between p-10">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white shadow-2xl group-hover:bg-white group-hover:text-[#0F172A] transition-all duration-500">
                    {item.icon}
                  </div>
                  
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-3xl font-black text-white leading-tight mb-2 uppercase italic tracking-tighter">
                      {item.name}
                    </h3>
                    <div className="w-12 h-1.5 bg-white rounded-full mb-6 group-hover:w-24 transition-all duration-500" />
                    <p className="text-white/70 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                      Scale Excellence <ArrowUpRight size={14} />
                    </p>
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* 🇮🇳 8. MADE IN INDIA SECTION */}
        <RevealSection>
          <div className="relative rounded-[4rem] bg-[#0F172A] p-12 md:p-20 overflow-hidden shadow-2xl group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#17978B]/20 blur-[100px] rounded-full" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-3 px-5 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
                  <span className="text-xl">🇮🇳</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#17978B]">8. Made in India</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-[1.1]">
                  Empowering Local Innovation <br/> <span className="text-slate-500 italic">For Global Impact.</span>
                </h2>
                <p className="text-slate-400 text-lg mb-10 max-w-xl leading-relaxed">
                  We proudly support the <span className="text-white font-bold">“Made in India”</span> initiative by empowering local businesses and promoting Indian innovation globally.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-8">
                  <div className="flex items-center gap-3 text-white/70 font-bold text-xs uppercase tracking-widest">
                    <CheckCircle2 size={18} className="text-[#17978B]" /> Local Empowerment
                  </div>
                  <div className="flex items-center gap-3 text-white/70 font-bold text-xs uppercase tracking-widest">
                    <CheckCircle2 size={18} className="text-[#17978B]" /> Global Promotion
                  </div>
                </div>
              </div>

              <div className="lg:w-1/3">
                 <div className="relative">
                    <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border border-white/10 animate-spin-slow absolute -inset-4" />
                    <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#17978B] to-[#2B63EC] flex flex-col items-center justify-center p-10 shadow-3xl">
                       <ShieldCheck size={80} className="text-white mb-4" />
                       <span className="text-white font-black text-[10px] tracking-[0.5em] uppercase text-center">National Pride</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </RevealSection>

      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Clients;