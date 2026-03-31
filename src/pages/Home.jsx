import React from "react";
import { 
  MessageCircle, Factory, Rocket, Coins, Share2, CheckCircle, 
  ArrowUpRight, Globe, TrendingUp, ShieldCheck, Zap, Users, Star,
  MousePointerClick, Landmark, UserCheck, BarChart3, Settings2, 
  Network, PiggyBank, Briefcase
} from "lucide-react";

const Home = () => {
  // Timeline Data
  const milestones = [
    {
      year: "2021",
      title: "The Foundation",
      description: "Started as a small consultancy focused on local MSME registrations and basic digital presence.",
      icon: <Landmark size={24} />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      year: "2023",
      title: "Digital Expansion",
      description: "Launched our full-scale Digital Vanguard suite, helping 100+ brands transition to AI-driven marketing.",
      icon: <Globe size={24} />,
      color: "from-purple-500 to-indigo-600"
    },
    {
      year: "2024",
      title: "Capital Strategy Lab",
      description: "Integrated financial forensics and venture readiness programs for high-growth startups.",
      icon: <TrendingUp size={24} />,
      color: "from-pink-500 to-rose-600"
    },
    {
      year: "2026",
      title: "The Future: Global Network",
      description: "Now serving clients across the UAE, USA, and Europe with our 360° growth blueprint.",
      icon: <Rocket size={24} />,
      color: "from-teal-500 to-emerald-600"
    }
  ];

  const services = [
    {
      title: "MSME Architecture",
      icon: <Factory size={32} />,
      description: "We navigate the complex landscape of Indian regulations, securing subsidies and ensuring 100% legal compliance.",
      items: ["Regulatory Frameworks", "Grant Acquisition", "Structural Consulting"],
      color: "from-[#1e293b] to-[#334155]", 
    },
    {
      title: "Market Domination",
      icon: <Rocket size={32} />,
      description: "Break through the noise with aggressive brand positioning and high-conversion growth trajectories.",
      items: ["Identity Engineering", "Exhibition Strategy", "Growth Hacking"],
      color: "from-[#be123c] to-[#fb7185]",
    },
    {
      title: "Capital Strategy",
      icon: <Coins size={32} />,
      description: "Fuel your expansion with precision-engineered financial planning and institutional funding support.",
      items: ["Venture Readiness", "Capital Optimization", "Fiscal Forensics"],
      color: "from-[#4338ca] to-[#6366f1]",
    },
    {
      title: "Digital Vanguard",
      icon: <Share2 size={32} />,
      description: "Harness AI-driven marketing ecosystems to dominate search engines and social platforms.",
      items: ["Omnichannel SEO", "Conversion Design", "Automated Outreach"],
      color: "from-[#0d9488] to-[#2dd4bf]",
    }
  ];

  const benefits = [
    {
      title: "Single Point of Contact",
      icon: <UserCheck size={28} />,
      desc: "No more juggling vendors. One dedicated partner for your entire growth journey.",
      className: "md:col-span-4",
    },
    {
      title: "Data-Driven Results",
      icon: <BarChart3 size={28} />,
      desc: "We replace guesswork with analytics to ensure every move scales your ROI.",
      className: "md:col-span-4",
    },
    {
      title: "Customized Solutions",
      icon: <Settings2 size={28} />,
      desc: "Tailored blueprints engineered specifically for your brand's unique DNA.",
      className: "md:col-span-4",
    },
    {
      title: "Strong Industry Network",
      icon: <Network size={28} />,
      desc: "Leverage our deep connections across Indian regulatory and digital sectors.",
      className: "md:col-span-6",
    },
    {
      title: "Cost-Effective Services",
      icon: <PiggyBank size={28} />,
      desc: "Maximum impact, optimized spend. High-end growth that respects your bottom line.",
      className: "md:col-span-6",
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#f8fbff] overflow-hidden selection:bg-teal-100 font-sans text-slate-900">
      
      {/* ================= 1. HERO SECTION ================= */}
      <section className="relative min-h-screen flex items-center pt-20 pb-20 px-6 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-20 blur-[120px] animate-[spin_30s_linear_infinite] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[80vw] h-[80vw] bg-gradient-to-r from-yellow-200 via-orange-300 to-rose-400 opacity-20 blur-[120px] animate-[spin_40s_linear_infinite_reverse] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:50px_50px] opacity-15 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-10">
            <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-xl border border-white px-5 py-2.5 rounded-full text-[11px] font-black uppercase tracking-[0.3em] shadow-sm text-blue-600">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Strategic Growth Partner
            </div>
            
            <h1 className="text-6xl md:text-[7.5rem] font-black leading-[0.85] tracking-tighter text-slate-900">
              Empowering <br />
              <span className="bg-gradient-to-r from-teal-600 via-blue-700 to-indigo-900 bg-clip-text text-transparent italic drop-shadow-md">
                Enterprises.
              </span>
            </h1>
            
            <p className="text-slate-500 text-xl md:text-2xl max-w-xl font-medium leading-relaxed border-l-4 border-teal-500 pl-8">
              The financial and digital blueprint for the next generation of Indian market leaders.
            </p>
            
            <div className="flex flex-wrap gap-5 pt-4">
              <button className="bg-gradient-to-r from-pink-500 to-rose-600 text-white px-14 py-6 rounded-full font-black shadow-2xl shadow-rose-500/30 hover:scale-105 transition active:scale-95 text-lg uppercase tracking-wider">
                Start Scaling
              </button>
              <button className="bg-white border border-slate-200 px-14 py-6 rounded-full font-black hover:bg-slate-50 transition shadow-sm text-lg uppercase tracking-wider">
                Our Strategy
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 grid-rows-6 gap-4 h-[650px]">
            <div className="col-span-1 row-span-4 rounded-[50px] overflow-hidden shadow-2xl border-[8px] border-white group">
              <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Consulting" />
            </div>
            <div className="col-span-1 row-span-2 bg-white/90 backdrop-blur-xl rounded-[35px] p-8 shadow-xl border border-white flex flex-col justify-center items-center text-center">
              <Users size={32} className="text-teal-500 mb-3" />
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Expert Team</p>
            </div>
            <div className="col-span-1 row-span-3 rounded-[35px] overflow-hidden shadow-xl border-[8px] border-white">
              <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d" className="w-full h-full object-cover" alt="Strategy" />
            </div>
            <div className="col-span-1 row-span-1 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-[25px] flex items-center justify-center shadow-lg p-2">
               <TrendingUp size={18} className="mr-1.5" />
               <span className="font-black text-[9px] uppercase tracking-tighter text-white">85% ROI Growth</span>
            </div>
            <div className="col-span-2 row-span-1 bg-slate-900 text-white rounded-[35px] px-10 flex items-center justify-between shadow-2xl group cursor-pointer hover:bg-teal-600 transition-all">
              <h3 className="font-black text-2xl tracking-tighter uppercase leading-none">Global Network</h3>
              <ArrowUpRight size={28} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. WHY CHOOSE US (STRATEGIC BENTO) ================= */}
      <section className="py-10 px-6 bg-white relative overflow-hidden">
        {/* Subtle decorative circles for visual interest (optional) */}
        <div className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-teal-500 opacity-5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-blue-500 opacity-5 blur-[150px] rounded-full pointer-events-none"></div>
        {/* A light pattern on white */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,#00000003_1px,transparent_1px),linear-gradient(-45deg,#00000003_1px,transparent_1px)] bg-[size:30px_30px] opacity-10 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter uppercase leading-none text-left md:text-center">
              Why Choose <span className="text-teal-500 italic">Us.</span>
            </h2>
            <p className="text-slate-500 font-medium text-xl max-w-2xl mx-auto text-left md:text-center">
              We don't just consult; we execute with clinical precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Lead Feature: End-to-End Project Management */}
            <div className="md:col-span-12 bg-gradient-to-r from-teal-600 to-blue-700 rounded-[50px] p-12 md:p-16 text-white flex flex-col md:flex-row items-center gap-10 shadow-2xl relative group overflow-hidden">
               <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:rotate-12 transition-transform duration-1000">
                  <Briefcase size={200} />
               </div>
               <div className="relative z-10 space-y-6 md:w-2/3">
                  <div className="h-14 w-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30">
                     <Briefcase size={32} />
                  </div>
                  <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">
                    End-to-End <br /> Project Management
                  </h3>
                  <p className="text-xl text-teal-50 font-medium leading-relaxed max-w-xl">
                    From initial concept and regulatory filings to final digital deployment, we handle the heavy lifting.
                  </p>
               </div>
               <div className="relative z-10 md:w-1/3 flex justify-center md:justify-end">
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[40px] text-center">
                      <div className="text-5xl font-black mb-1">100%</div>
                      <div className="text-[10px] font-black uppercase tracking-[0.3em] opacity-70">Accountability</div>
                  </div>
               </div>
            </div>

            {benefits.map((benefit, index) => (
              <div key={index} className={`${benefit.className} bg-slate-50 backdrop-blur-md rounded-[45px] p-10 border border-slate-100 flex flex-col justify-between hover:border-teal-500/50 transition-all duration-500 group shadow-lg`}>
                <div className="space-y-6">
                  <div className="h-14 w-14 bg-teal-500/10 rounded-2xl flex items-center justify-center text-teal-500 group-hover:bg-teal-500 group-hover:text-white transition-all">
                    {benefit.icon}
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tight leading-tight">{benefit.title}</h4>
                  <p className="text-slate-500 font-medium leading-relaxed italic text-sm">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3. OUR JOURNEY ================= */}
      <section className="py-32 px-6 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] bg-[size:40px_40px] opacity-[0.08] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
             <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter uppercase leading-none">
                Our <span className="text-teal-600 italic">Journey.</span>
             </h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-slate-200 hidden md:block"></div>
            <div className="space-y-24">
              {milestones.map((m, i) => (
                <div key={i} className={`flex flex-col md:flex-row items-center justify-between gap-12 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="w-full md:w-[45%] space-y-6 text-center md:text-left group text-left">
                    <div className={`text-6xl font-black bg-gradient-to-r ${m.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500`}>
                      {m.year}
                    </div>
                    <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">{m.title}</h3>
                    <p className="text-slate-500 text-lg font-medium leading-relaxed italic">{m.description}</p>
                  </div>
                  <div className="relative z-10 w-20 h-20 rounded-full bg-white border-4 border-slate-100 flex items-center justify-center text-slate-900 shadow-xl group-hover:scale-125 transition-all">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center text-white`}>
                      {m.icon}
                    </div>
                  </div>
                  <div className="w-full md:w-[45%] hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. OUR SERVICES ================= */}
      <section className="py-32 px-6 bg-[#f0f9ff] relative overflow-hidden" id="services">
        <div className="absolute top-[20%] right-[-15%] w-[50vw] h-[50vw] bg-teal-400 opacity-10 blur-[130px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div className="space-y-4">
              <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter uppercase leading-[0.85]">
                Our <br/> <span className="text-teal-600">Services.</span>
              </h2>
              <div className="h-2 w-32 bg-slate-900 rounded-full"></div>
            </div>
            <p className="text-slate-400 text-xl font-bold max-w-sm italic leading-relaxed text-left">
              "We don't provide templates. We engineer custom growth architectures for Indian enterprises."
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            {services.map((s, i) => (
              <div key={i} className={`group relative bg-gradient-to-br ${s.color} rounded-[4.5rem] p-12 md:p-16 transition-all duration-700 hover:-translate-y-4 shadow-2xl overflow-hidden min-h-[550px] flex flex-col`}>
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                <div className="relative z-10 flex flex-col h-full text-white text-left">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-3xl rounded-3xl border border-white/30 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500 shadow-xl">
                    {s.icon}
                  </div>
                  <h3 className="text-5xl font-black tracking-tighter mb-6 uppercase leading-none">{s.title}</h3>
                  <p className="text-white/80 font-bold text-xl mb-12 leading-relaxed max-w-md italic">{s.description}</p>
                  <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-10 border-t border-white/20">
                    {s.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-[12px] font-black uppercase tracking-[0.2em]">
                        <CheckCircle size={18} className="text-teal-400" /> {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHATSAPP CTA ================= */}
      <a
        href="https://wa.me/918501011026"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-12 right-12 bg-[#25D366] text-white p-8 rounded-[2.5rem] shadow-[0_20px_80px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all z-50 group flex items-center gap-4"
      >
        <div className="max-w-0 overflow-hidden group-hover:max-w-[250px] transition-all duration-700 font-black text-lg whitespace-nowrap uppercase tracking-widest">
          Talk to an Expert
        </div>
        <MessageCircle size={38} className="group-hover:rotate-12 transition-transform" />
      </a>
    </div>
  );
};

export default Home;