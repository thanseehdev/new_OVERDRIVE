import React from "react";
import { motion } from "framer-motion";
import { Phone, ArrowRight, ChevronDown } from "lucide-react";
import { FaInstagram, FaFacebook } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-background flex items-center justify-center">
      {/* BACKGROUND VIDEO WITH DUAL OVERLAY */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-background/70 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background z-10" />
        <video
          src="/carvideo.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105"
        ></video>
      </div>

      {/* HUGE BACKGROUND TEXT */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none opacity-[0.03]">
        <h1 className="text-[20vw] font-bebas text-stroke tracking-tighter whitespace-nowrap select-none">
          OVERDRIVE
        </h1>
      </div>

      {/* ABSTRACT GLOWS */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none z-10 animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none z-10 animate-blob" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center text-center mt-12">


        <div className="overflow-hidden mb-6 py-2">
          <motion.h1
            initial={{ y: "110%", rotate: 2 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-bebas text-white leading-[0.85] tracking-wide"
          >
            THE ART OF <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 via-accent-500 to-accent-600 relative inline-block">
              AUTOMOTIVE
              {/* Fake reflection */}
              <span className="absolute inset-0 bg-gradient-to-b from-transparent to-white/10 mix-blend-overlay pointer-events-none"></span>
            </span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="text-gray-400 text-base sm:text-lg max-w-xl mb-12 font-light tracking-wide leading-relaxed"
        >
          Upgrade your vehicle with premium accessories, stylish modifications, and quality services designed for performance, comfort, and a perfect look.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          <a
            href="#services"
            className="group relative px-8 py-4 bg-accent-500 text-white font-medium uppercase tracking-[0.2em] text-xs overflow-hidden"
          >
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]"></div>
            <span className="relative z-10 flex items-center gap-3 group-hover:text-background transition-colors duration-500">
              Discover Services <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>

         <a
  href="tel:+919745507607"
  className="group px-8 py-4 text-gray-300 font-medium uppercase tracking-[0.2em] text-xs flex items-center gap-3 hover:text-accent-500 transition-colors"
>
  <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent-500 group-hover:bg-accent-500/10 transition-all">
    <Phone size={14} />
  </span>
  Book Consultation
</a>
        </motion.div>
      </div>

      {/* SOCIAL LINKS - LEFT FIXED OR BOTTOM LEFT */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-12 left-6 md:left-12 z-20 hidden lg:flex flex-col gap-6 items-center"
      >
        <div className="w-px h-16 bg-white/20"></div>
        {[
          { icon: <FaInstagram size={18} />, href: "https://www.instagram.com/new_overdrive?igsh=MWs1aG0ydnR4anB0dA==" },
          { icon: <FaFacebook size={18} />, href: "https://facebook.com" },
        ].map((social, index) => (
          <a
            key={index}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-accent-500 transition-colors duration-300 transform hover:scale-110"
          >
            {social.icon}
          </a>
        ))}
      </motion.div>


    </section>
  );
}
