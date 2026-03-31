import React from 'react';

const Footer = () => {
  return (
    <footer className="relative mt-20 overflow-hidden bg-[#030712] pt-20 pb-10 text-white">
      {/* Vibrant Background "Glows" - 
        These match the pink and green accents from your hero section 
      */}
      <div className="absolute -top-20 -left-20 h-[400px] w-[400px] rounded-full bg-pink-600/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[300px] w-[500px] rounded-full bg-emerald-500/10 blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-blue-600/5 blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
          
          {/* Brand & Mission - 4 Columns */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-xl">
                <span className="text-[#030712] font-black text-sm">SK</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tighter">
                SK <span className="bg-gradient-to-r from-pink-500 via-blue-500 to-emerald-400 bg-clip-text text-transparent">MARKETINGS</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              Strategizing the future of Indian enterprises. We blend deep-rooted local expertise 
              with global digital standards to elevate your brand.
            </p>
            <div className="flex gap-4">
              {['LinkedIn', 'Twitter', 'Instagram'].map((social) => (
                <a key={social} href="#" className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation - 2 Columns */}
          <div className="md:col-span-2">
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-500">Links</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-300">
              {['Services', 'About', 'Clients', 'Portfolio', 'Contact'].map((item) => (
                <li key={item} className="hover:text-pink-400 cursor-pointer transition-colors">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info - 2 Columns */}
          <div className="md:col-span-2">
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-pink-500">Office</h3>
            <div className="space-y-4 text-sm text-gray-300">
              <p>Tirupati, <br /> Andhra Pradesh</p>
              <p className="text-gray-500">skmak13@gmail.com</p>
            </div>
          </div>

          {/* Consultation Card - 3 Columns */}
          <div className="md:col-span-3">
            <div className="relative group rounded-3xl overflow-hidden bg-white/5 border border-white/10 p-8 backdrop-blur-md transition-all hover:border-white/20">
              {/* Inner Gradient Glow */}
              <div className="absolute -right-10 -top-10 h-24 w-24 bg-pink-500/20 blur-2xl group-hover:bg-pink-500/40 transition-all" />
              
              <h4 className="text-lg font-bold mb-3">Elevate Today</h4>
              <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                Start your digital transformation journey with our expert team.
              </p>
              <button className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-blue-600 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-pink-500/20 active:scale-95 transition-transform">
                Consult Now ↗
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="mt-20 border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-medium text-gray-600 uppercase tracking-widest">
            © {new Date().getFullYear()} SK Marketings. Made for India IN
          </p>
          <div className="flex gap-8 text-[10px] font-bold text-gray-500">
            <span className="cursor-pointer hover:text-white">Privacy</span>
            <span className="cursor-pointer hover:text-white">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;