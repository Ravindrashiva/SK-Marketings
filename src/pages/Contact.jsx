import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Phone, User, MessageSquare, MapPin, Send, 
  Globe2, Clock, CheckCircle2, Sparkles, ShieldCheck,
  MessageCircle, Mail, ArrowUpRight, Zap, Loader2 // Changed Instagram to MessageCircle
} from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      alert("Field Validation Required: Please complete the brief.");
      return;
    }

    setIsSubmitting(true);
    
    // Artificial delay for high-end "Processing" feel
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const whatsappMessage = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/918501011026?text=${whatsappMessage}`);
    
    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <div className="relative pt-32 pb-24 bg-[#fcfdfe] overflow-hidden font-sans">
      
      {/* 🌌 DYNAMIC BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-5%] left-[-5%] w-[800px] h-[800px] bg-emerald-50/50 blur-[130px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[700px] h-[700px] bg-blue-50/50 blur-[130px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* --- LEFT: INTERACTIVE INTAKE ENGINE --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:col-span-7 bg-white p-12 md:p-16 rounded-[4rem] shadow-2xl border border-white relative overflow-hidden"
          >
            <AnimatePresence>
                {isSubmitting && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-emerald-500/5 backdrop-blur-[2px] z-20 flex items-center justify-center"
                    >
                        <div className="flex flex-col items-center gap-4">
                            <Loader2 className="text-[#10b981] animate-spin" size={40} />
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#10b981]">Syncing with Servers...</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="relative z-10">
                <h2 className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-900 mb-14 flex items-center gap-4 italic">
                  Digital Briefing <div className="w-12 h-[2px] bg-[#10b981]" />
                </h2>

                <form onSubmit={handleSubmit} className="space-y-12">
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                      <input
                        required
                        className="w-full bg-slate-50 border-2 border-transparent rounded-2xl p-5 text-sm font-bold text-slate-800 focus:border-emerald-500/20 focus:bg-white outline-none transition-all"
                        placeholder="John Doe"
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Contact Number</label>
                      <input
                        required
                        className="w-full bg-slate-50 border-2 border-transparent rounded-2xl p-5 text-sm font-bold text-slate-800 focus:border-emerald-500/20 focus:bg-white outline-none transition-all"
                        placeholder="+91 00000 00000"
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Strategy Requirements</label>
                    <textarea
                      required
                      className="w-full bg-slate-50 border-2 border-transparent rounded-3xl p-6 text-sm font-bold text-slate-800 h-36 focus:border-emerald-500/20 focus:bg-white outline-none transition-all resize-none"
                      placeholder="Briefly describe your goals..."
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-7 rounded-[2.5rem] font-black text-[12px] uppercase tracking-[0.6em] flex items-center justify-center gap-4 transition-all shadow-2xl ${
                        isSuccess ? 'bg-[#10b981] text-white' : 'bg-[#0f172a] text-white hover:bg-emerald-600'
                    }`}
                  >
                    {isSuccess ? (
                        <>Transmission Sent <CheckCircle2 size={18} /></>
                    ) : (
                        <>Initiate Analysis <Send size={18} /></>
                    )}
                  </motion.button>
                </form>
            </div>
          </motion.div>

          {/* --- RIGHT: BENTO ACTION TILES --- */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6">
            
            <motion.div 
                whileHover={{ y: -5, backgroundColor: "#0f172a", color: "#fff" }}
                className="col-span-2 p-10 bg-white border border-slate-100 rounded-[3.5rem] transition-all group"
            >
                <MapPin className="text-[#10b981] mb-6" size={32} />
                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400 group-hover:text-slate-500 mb-2">Primary Hub</p>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">Tirupati, Andhra Pradesh</h3>
            </motion.div>

            <motion.a 
                href="mailto:skmak13@gmail.com"
                whileHover={{ scale: 1.05 }}
                className="bg-emerald-50 p-8 rounded-[3rem] border border-emerald-100 flex flex-col justify-between group"
            >
                <Mail className="text-[#10b981]" size={24} />
                <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-emerald-600 mb-1">Email Strategy</p>
                    <p className="text-[11px] font-black text-slate-800 break-all leading-tight">skmak13@gmail.com</p>
                </div>
            </motion.a>

            {/* --- FIXED WHATSAPP TILE --- */}
            <motion.a 
                href="https://wa.me/918501011026"
                target="_blank"
                whileHover={{ scale: 1.05, backgroundColor: "#25D366" }}
                className="bg-[#25D366]/10 p-8 rounded-[3rem] border border-[#25D366]/20 flex flex-col justify-between group transition-colors"
            >
                <MessageCircle className="text-[#25D366] group-hover:text-white transition-colors" size={24} />
                <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-[#25D366] group-hover:text-white/80 mb-1">WhatsApp</p>
                    <p className="text-[11px] font-black group-hover:text-white transition-colors">+91 85010 11026</p>
                </div>
            </motion.a>

            <div className="col-span-2 p-8 bg-white border border-slate-100 rounded-[3rem] flex items-center justify-between group">
                <div className="space-y-1">
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 leading-none">Support Lines</p>
                    <p className="text-lg font-black text-slate-900 tracking-tighter">+91 85010 11026</p>
                    <p className="text-lg font-black text-slate-300 tracking-tighter leading-none">+91 91824 60018</p>
                </div>
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 group-hover:bg-[#10b981] group-hover:text-white transition-all shadow-sm">
                    <Phone size={22} />
                </div>
            </div>

            <motion.a 
                href="http://www.skmarketings.com"
                target="_blank"
                className="col-span-2 flex items-center justify-between p-6 bg-slate-50 rounded-full px-10 group hover:bg-white border border-transparent hover:border-slate-100 transition-all"
            >
                <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-[#0f172a] rounded-lg flex items-center justify-center text-white"><Globe2 size={14}/></div>
                    <span className="text-xs font-black uppercase italic tracking-tighter">Official Portal</span>
                </div>
                <ArrowUpRight size={20} className="text-slate-300 group-hover:text-[#10b981] transition-colors" />
            </motion.a>

          </div>
        </div>

        {/* --- LIVE STATUS BAR --- */}
        <div className="mt-20 flex flex-wrap justify-center gap-12 border-t border-slate-100 pt-16">
            {[
                { label: "India Hub", value: "Active", icon: <CheckCircle2 className="text-emerald-500" size={14} /> },
                { label: "SLA Response", value: "< 2 Hours", icon: <Clock className="text-blue-500" size={14} /> },
                { label: "Strategy Security", value: "Encrypted", icon: <ShieldCheck className="text-indigo-500" size={14} /> }
            ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-xl shadow-sm">{stat.icon}</div>
                    <div>
                        <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">{stat.label}</p>
                        <p className="text-xs font-black text-slate-800 uppercase">{stat.value}</p>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </div>
  );
};

export default Contact;