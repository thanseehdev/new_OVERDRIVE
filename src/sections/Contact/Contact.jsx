import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
  };

  return (
    <section id="contact" className="py-32 bg-surface relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[150px] pointer-events-none -translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          {/* LEFT: TEXT & INFO */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-12"
          >
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-accent-500"></div>
                <span className="text-gray-400 font-medium tracking-[0.3em] uppercase text-xs">Get In Touch</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-bebas text-white tracking-wide mb-8 leading-none">
                CONTACT <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-600">US</span>
              </h2>
              <p className="text-gray-400 text-base font-light leading-relaxed max-w-md">
                Have a project in mind or need premium accessories for your vehicle? We're here to help elevate your driving experience.
              </p>
            </div>

            <div className="flex flex-col gap-8 mt-2">
              {[
                { icon: <MapPin size={20} strokeWidth={1.5} />, title: "Location", details: "Hindhustan Tower, Near Old RTO Office, Town Hall Road, Thalassery-670101" },
                { icon: <Phone size={20} strokeWidth={1.5} />, title: "Phone", details: "+91 9745507607" },
                { icon: <Mail size={20} strokeWidth={1.5} />, title: "Email", details: "contact@newoverdrive.com" }
              ].map((info, idx) => (
                <div key={idx} className="flex items-start gap-6 group">
                  <div className="w-12 h-12 rounded-none border border-white/10 bg-background flex items-center justify-center text-accent-500 shrink-0 group-hover:border-accent-500/50 group-hover:bg-accent-500/10 transition-all duration-300">
                    {info.icon}
                  </div>
                  <div className="pt-1">
                    <h4 className="font-medium text-white tracking-wider text-sm uppercase mb-2">{info.title}</h4>
                    <p className="text-gray-500 text-sm font-light leading-relaxed">{info.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: FORM */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Form Glow */}
            <div className="absolute inset-0 bg-accent-500/5 blur-3xl pointer-events-none"></div>

            <div className="relative glass-panel p-8 md:p-12 border-white/10 bg-background/50">
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                
                <div className="group">
                  <label className="block text-[10px] font-medium text-gray-400 mb-3 uppercase tracking-[0.2em]">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-0 py-3 bg-transparent border-b border-white/10 text-white focus:outline-none focus:border-accent-500 transition-colors duration-300 placeholder-white/20 text-sm font-light"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="group">
                  <label className="block text-[10px] font-medium text-gray-400 mb-3 uppercase tracking-[0.2em]">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-0 py-3 bg-transparent border-b border-white/10 text-white focus:outline-none focus:border-accent-500 transition-colors duration-300 placeholder-white/20 text-sm font-light"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="group">
                  <label className="block text-[10px] font-medium text-gray-400 mb-3 uppercase tracking-[0.2em]">Your Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-0 py-3 bg-transparent border-b border-white/10 text-white focus:outline-none focus:border-accent-500 transition-colors duration-300 resize-none placeholder-white/20 text-sm font-light"
                    placeholder="Tell us about your requirements"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="group relative w-full flex items-center justify-center gap-3 bg-accent-500 text-white px-8 py-4 font-medium uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-background transition-colors duration-500 mt-4 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Send Message
                    <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
