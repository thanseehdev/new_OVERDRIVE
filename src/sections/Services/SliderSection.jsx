import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import mod1 from "../../assets/modification.JPG";
import mod2 from "../../assets/mod1.JPG";
import acc1 from "../../assets/acc.JPG";
import acc2 from "../../assets/acc1.JPG";
import lux1 from "../../assets/lax.JPG";
import lux2 from "../../assets/seat.JPG";
import ppf1 from "../../assets/ppf.jpeg";
import ppf2 from "../../assets/ppf1.jpeg";

const services = [
  {
    title: "Modification",
    subtitle: "Personalize Your Car with Premium Styling",
    images: [mod1, mod2],
    index: "01"
  },
  {
    title: "Accessories",
    subtitle: "High-End Add-ons & Tech Integrations",
    images: [acc1, acc2],
    index: "02"
  },
  {
    title: "Luxury Seats",
    subtitle: "Comfort Redefined with Custom Upholstery",
    images: [lux1, lux2],
    index: "03"
  },
  {
    title: "Ceramic + PPF",
    subtitle: "Ultimate Paint Protection & Gloss",
    images: [ppf1, ppf2],
    index: "04"
  },
];

export default function SliderSection() {

  return (
    <section id="services" className="py-32 bg-background relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-px w-12 bg-accent-500"></div>
              <span className="text-gray-400 font-medium tracking-[0.3em] uppercase text-xs">Our Expertise</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-6xl md:text-8xl font-bebas text-white tracking-wide leading-none"
            >
              PREMIUM <br />
              <span className="text-accent-500">SERVICES</span>
            </motion.h2>
          </div>

          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 max-w-sm font-light text-sm leading-relaxed"
          >
            We transform ordinary vehicles into extraordinary machines. Explore our comprehensive suite of high-end automotive enhancements tailored for the discerning driver.
          </motion.p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="group relative bg-surface overflow-hidden border border-white/5 hover:border-accent-500/30 transition-colors duration-500 flex flex-col h-full"
            >
              {/* IMAGE CONTAINER */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                {/* First Image */}
                <img
                  src={service.images[0]}
                  alt={service.title}
                  className="w-full h-full object-cover filter grayscale-[50%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'; }}
                />

                {/* Second Image (Fades in on hover) */}
                {service.images[1] && (
                  <img
                    src={service.images[1]}
                    alt={`${service.title} alternate`}
                    className="absolute inset-0 w-full h-full object-cover filter grayscale-[50%] group-hover:grayscale-0 opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                    
                  />
                )}
                
                {/* GRADIENT OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none z-10"></div>
                
                {/* INDEX NUMBER */}
                <div className="absolute top-6 left-6 font-bebas text-5xl text-white/10 group-hover:text-accent-500/20 transition-colors duration-500 pointer-events-none z-20">
                  {service.index}
                </div>
              </div>

              {/* TEXT CONTENT */}
              <div className="relative p-8 md:p-10 bg-surface flex flex-col flex-grow z-10 border-t border-white/5">
                <div className="flex justify-between items-end mb-4">
                  <h3 className="font-bebas text-4xl md:text-5xl text-white tracking-wide">
                    {service.title}
                  </h3>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent-500 group-hover:border-accent-500 group-hover:text-background transition-all duration-300">
                    <ArrowUpRight size={20} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
                <p className="text-gray-400 text-sm font-light">
                  {service.subtitle}
                </p>
                {/* Hover line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-accent-500 group-hover:w-full transition-all duration-700 ease-[0.16,1,0.3,1]"></div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
