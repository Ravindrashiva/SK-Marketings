import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe, ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Clients", path: "/clients" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <nav className="fixed top-6 left-0 right-0 z-[100] px-4 md:px-8">
      <div className={`max-w-7xl mx-auto transition-all duration-500 ${
        isScrolled ? "scale-95" : "scale-100"
      }`}>
        
        <div className="relative bg-white/80 backdrop-blur-2xl border border-white/50 rounded-[2.5rem] px-6 py-3 md:px-10 md:py-4 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
          
          {/* ================= LOGO SECTION ================= */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:bg-teal-600 transition-colors duration-500">
                <span className="text-xl md:text-2xl font-black italic tracking-tighter">SK</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-teal-500 border-2 border-white rounded-full animate-pulse"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-black tracking-tighter text-gray-900 leading-none group-hover:text-teal-600 transition-colors">
                MARKETINGS
              </span>
              <span className="text-[9px] font-black text-teal-600 tracking-[0.15em] uppercase leading-none mt-1 opacity-80">
                Global Strategy
              </span>
            </div>
          </Link>

          {/* ================= DESKTOP MENU ================= */}
          <div className="hidden md:flex items-center gap-1 bg-gray-50/50 p-1.5 rounded-2xl border border-gray-100/50">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-6 py-2.5 text-[11px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 ${
                    isActive 
                    ? "bg-white text-teal-600 shadow-sm" 
                    : "text-gray-500 hover:text-gray-900 hover:bg-white/50"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* ================= ACTION BUTTONS ================= */}
          <div className="flex items-center gap-3">
            {/* Made In India Badge - Desktop */}
            <div className="hidden lg:flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl border border-emerald-100 text-[10px] font-black uppercase tracking-wider">
              <Globe size={14} className="animate-spin-slow" />
              India 🇮🇳
            </div>

            <Link to="/contact" className="hidden md:block">
              <button className="bg-gray-900 text-white px-8 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-teal-600 hover:shadow-[0_10px_25px_rgba(13,148,136,0.3)] transition-all active:scale-95 flex items-center gap-2">
                Consult Now <ArrowUpRight size={16} />
              </button>
            </Link>

            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-3 bg-gray-50 text-gray-900 rounded-2xl md:hidden hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* ================= MOBILE MENU OVERLAY ================= */}
        <div className={`absolute top-full left-0 right-0 mt-4 bg-white/95 backdrop-blur-3xl rounded-[2.5rem] border border-white shadow-2xl overflow-hidden transition-all duration-500 md:hidden ${
          isMobileMenuOpen ? "max-h-[500px] opacity-100 p-8" : "max-h-0 opacity-0 p-0 pointer-events-none"
        }`}>
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-2xl font-black tracking-tighter flex items-center justify-between ${
                  location.pathname === item.path ? "text-teal-600" : "text-gray-900"
                }`}
              >
                {item.name}
                <div className={`w-2 h-2 rounded-full ${location.pathname === item.path ? "bg-teal-500" : "bg-gray-200"}`}></div>
              </Link>
            ))}
            <div className="h-px bg-gray-100 my-2"></div>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              <button className="w-full bg-teal-600 text-white py-5 rounded-3xl font-black text-lg shadow-xl shadow-teal-600/20 active:scale-95 transition-transform">
                Get Started
              </button>
            </Link>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;