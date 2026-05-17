import React from "react";
import { ArrowRight } from "lucide-react";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-background pt-32 pb-10 text-white relative overflow-hidden border-t border-white/5">

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">

          {/* BRANDING */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-8 group">
              <img
                src="new-NOD.png"
                alt="Logo"
                className="h-16 w-auto object-contain grayscale group-hover:grayscale-0 transition-all"
                
              />
            </div>
            <p className="text-gray-400 text-sm font-light leading-relaxed mb-8 pr-8">
              We provide premium car modification, accessories, PPF, ceramic coating, and luxury custom solutions to elevate your driving experience.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/new_overdrive?igsh=MWs1aG0ydnR4anB0dA==" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-accent-500 hover:border-accent-500 transition-all duration-300 transform hover:-translate-y-1">
                <FaInstagram size={16} />
              </a>
              <a href="https://facebook.com" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-accent-500 hover:border-accent-500 transition-all duration-300 transform hover:-translate-y-1">
                <FaFacebook size={16} />
              </a>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-medium text-white tracking-widest text-xs uppercase mb-8">Quick Links</h3>
            <ul className="flex flex-col gap-4 text-gray-400 text-sm font-light">
              <li><a href="#home" className="hover:text-accent-500 transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-accent-500 group-hover:w-4 transition-all"></span>Home</a></li>
              <li><a href="#about" className="hover:text-accent-500 transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-accent-500 group-hover:w-4 transition-all"></span>About Us</a></li>
              <li><a href="#services" className="hover:text-accent-500 transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-accent-500 group-hover:w-4 transition-all"></span>Services</a></li>
              <li><a href="#contact" className="hover:text-accent-500 transition-colors flex items-center gap-2 group"><span className="w-0 h-px bg-accent-500 group-hover:w-4 transition-all"></span>Contact</a></li>
            </ul>
          </div>

          {/* SERVICES LINKS */}
          <div className="lg:col-span-2">
            <h3 className="font-medium text-white tracking-widest text-xs uppercase mb-8">Services</h3>
            <ul className="flex flex-col gap-4 text-gray-400 text-sm font-light">
              <li><a href="#services" className="hover:text-accent-500 transition-colors">Car Modification</a></li>
              <li><a href="#services" className="hover:text-accent-500 transition-colors">Premium Accessories</a></li>
              <li><a href="#services" className="hover:text-accent-500 transition-colors">PPF & Ceramic</a></li>
              <li><a href="#services" className="hover:text-accent-500 transition-colors">Luxury Seating</a></li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div className="lg:col-span-3">
            <h3 className="font-medium text-white tracking-widest text-xs uppercase mb-8">Newsletter</h3>
            <p className="text-gray-400 text-sm font-light mb-6 leading-relaxed">
              Subscribe to get special offers, free giveaways, and updates.
            </p>
            <div className="flex border-b border-white/20 pb-2 focus-within:border-accent-500 transition-colors group">
              <input
                type="email"
                placeholder="YOUR EMAIL"
                className="bg-transparent text-xs tracking-widest w-full outline-none text-white placeholder-gray-600 uppercase"
              />
              <button className="text-gray-500 hover:text-accent-500 transition-colors shrink-0">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

        </div>

        {/* GIANT TEXT */}
        <div className="w-full overflow-hidden flex justify-center mb-12 opacity-5 select-none pointer-events-none">
          <h1 className="text-[12vw] font-bebas leading-none tracking-tighter whitespace-nowrap">
            NEW OVERDRIVE
          </h1>
        </div>

        {/* BOTTOM */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-widest text-gray-500 font-light">
          <p>© {new Date().getFullYear()} NEW OVERDRIVE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
