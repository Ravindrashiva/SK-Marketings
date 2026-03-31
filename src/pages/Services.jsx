import React from "react";
import { 
  Factory, Rocket, Coins, Share2, CheckCircle, ArrowRight, 
  ShieldCheck, Zap, Globe, BarChart3, Microscope, Landmark 
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  const serviceList = [
    {
      title: "MSME Regulatory",
      icon: <Factory size={26} />,
      desc: "Complete navigation of the Indian MSME ecosystem including Udyam, ZED, and GeM portal integrations.",
      focus: "Compliance",
      items: ["ZED Gold Certification", "Lean Manufacturing", "GeM Portal Setup"],
      outcome: "100%",
      label: "Audit Success",
      bgColor: "from-[#14B8A6] to-[#2563EB]", 
      route: "/services/msme",
    },
    {
      title: "Global Promotions",
      icon: <Globe size={26} />,
      desc: "Strategic brand scaling via international trade fairs and B2B buyer-seller consortiums.",
      focus: "Export",
      items: ["Exhibition Design", "Buyer Sourcing", "Trade Logistics"],
      outcome: "Global",
      label: "Market Reach",
      bgColor: "from-[#EC4899] to-[#6366F1]", 
      route: "/services/promotion",
    },
    {
      title: "Industrial Finance",
      icon: <Coins size={26} />,
      desc: "Optimized debt/equity fundraising and capital structure modeling for heavy industrial units.",
      focus: "Capital",
      items: ["Bank Syndication", "CMA Data Reports", "DPR Preparation"],
      outcome: "Secure",
      label: "Funding Flow",
      bgColor: "from-[#10B981] to-[#14B8A6]", 
      route: "/services/finance",
    },
    {
      title: "B2B Marketing",
      icon: <BarChart3 size={26} />,
      desc: "High-performance digital lead generation specifically for the niche manufacturing sectors.",
      focus: "Growth",
      items: ["Industrial SEO", "WhatsApp Funnels", "LinkedIn Ads"],
      outcome: "12x",
      label: "Avg. Lead Gen",
      bgColor: "from-[#A855F7] to-[#1D4ED8]", 
      route: "/services/digital",
    },
    {
      title: "Subsidy Advisory",
      icon: <Landmark size={26} />,
      desc: "Unlocking government incentives and CLCSS technology subsidies for plant modernization.",
      focus: "Benefits",
      items: ["Grant Writing", "Subsidy Tracking", "Audit Liaison"],
      outcome: "Verified",
      label: "Benefit Access",
      bgColor: "from-[#F59E0B] to-[#EF4444]", 
      route: "/services/subsidies",
    },
    {
      title: "Process Innovation",
      icon: <Zap size={26} />,
      desc: "Modernizing legacy manufacturing workflows through ERP integration and cloud automation.",
      focus: "Efficiency",
      items: ["ERP Implementation", "Cloud Migration", "AI Workflows"],
      outcome: "Fast",
      label: "Execution",
      bgColor: "from-[#3B82F6] to-[#2DD4BF]", 
      route: "/services/tech",
    },
    {
      title: "R&D Consultation",
      icon: <Microscope size={26} />,
      desc: "Guidance on industrial R&D lab setups and securing government research grants.",
      focus: "Innovation",
      items: ["Lab Certification", "IPR Filing", "R&D Grants"],
      outcome: "Elite",
      label: "Tech Edge",
      bgColor: "from-[#6366F1] to-[#A855F7]", 
      route: "/services/rnd",
    },
    {
      title: "Strategic Scaling",
      icon: <Rocket size={26} />,
      desc: "Comprehensive market entry blueprints for startups looking to dominate their niche.",
      focus: "Strategy",
      items: ["Market Analysis", "Scaling Roadmap", "Exit Strategy"],
      outcome: "Prime",
      label: "Market Position",
      bgColor: "from-[#1E293B] to-[#334155]", 
      route: "/services/strategy",
    }
  ];

  return (
    <section className="relative py-24 bg-[#FDF8F6] overflow-hidden font-sans">
      
      {/* --- MESH BACKGROUND (Peach & Lavender) --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-5%] left-[-5%] w-[80%] h-[80%] bg-[#E0E7FF]/60 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-[#FCE7F3]/70 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-slate-100 text-[10px] uppercase tracking-[0.4em] text-[#17978B] font-black mb-6"
          >
            <ShieldCheck size={14} className="fill-[#17978B] text-white" />
            Verified Excellence
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-[900] text-slate-900 leading-[1] tracking-tighter uppercase mb-6"
          >
            Why Partner <br />
            With <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#17978B] via-[#2B63EC] to-[#6366F1]">Our Agency.</span>
          </motion.h2>
          
          <p className="max-w-xl mx-auto text-slate-500 font-medium text-lg leading-relaxed">
            We deliver the financial, regulatory, and digital blueprint for the <br className="hidden md:block"/> next generation of industrial market leaders.
          </p>
        </div>

        {/* --- Small High-Density Bento Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceList.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => navigate(s.route)}
              className={`relative group cursor-pointer bg-gradient-to-br ${s.bgColor} p-8 rounded-[3rem] shadow-xl text-white overflow-hidden flex flex-col justify-between min-h-[460px] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500`}
            >
              {/* Floating Decorative Icon */}
              <div className="absolute right-[-10%] top-[-5%] opacity-10 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-1000">
                 {React.cloneElement(s.icon, { size: 220 })}
              </div>

              <div className="relative z-10">
                {/* Icon Circle */}
                <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/20 border border-white/30 mb-8 backdrop-blur-md group-hover:rotate-12 transition-transform">
                  {s.icon}
                </div>

                <div className="mb-4 inline-block px-3 py-1 rounded-lg bg-black/10 border border-white/10 text-[9px] font-black uppercase tracking-widest italic">
                  {s.focus}
                </div>

                <h3 className="text-2xl font-black mb-4 leading-tight uppercase tracking-tight">{s.title}</h3>
                <p className="text-white/80 text-xs font-medium leading-relaxed mb-8 min-h-[60px]">
                  {s.desc}
                </p>

                {/* Structured Sub-Services List */}
                <div className="space-y-2 mb-8">
                  {s.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-tight">
                      <CheckCircle size={12} className="text-white/60" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Accountability Footer */}
              <div className="relative z-10 mt-auto pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="block text-2xl font-black tracking-tighter leading-none">{s.outcome}</span>
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-70 italic">{s.label}</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center group-hover:-rotate-45 transition-transform shadow-lg">
                  <ArrowRight size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;