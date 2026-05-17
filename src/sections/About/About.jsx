import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  ShieldCheck,
  ThumbsUp,
  ChevronRight,
} from "lucide-react";

const IMAGES = ["/web2.png", "/web3.png", "/web1.png", "/5.png", "/6.png"];

export default function About() {
  const [index, setIndex] = useState(0);

  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-32 bg-surface overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-40 -right-40 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-accent-500/5 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* HEADER */}
        <div className="mb-14 sm:mb-16 lg:mb-20">
          <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-5">
            <div className="h-px w-10 sm:w-14 bg-accent-500" />

            <span className="text-gray-400 uppercase tracking-[0.25em] sm:tracking-[0.35em] text-[10px] sm:text-xs">
              Discover Our Story
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bebas text-white leading-none">
            ABOUT{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-600">
              US
            </span>
          </h2>
        </div>

        {/* BODY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT */}
          <div className="lg:col-span-5 space-y-8 sm:space-y-10">
            {/* DESCRIPTION */}
            <div className="space-y-5 sm:space-y-6 text-gray-400 leading-relaxed text-sm sm:text-base">
              <p>
                <span className="text-white font-semibold">
                  New Overdrive Car Accessories
                </span>{" "}
                in Thalassery delivers premium automotive solutions with a
                focus on quality, trust, and customer satisfaction.
              </p>

              <p>
                Located at Hindhustan Tower near Old RTO Office, we ensure a
                smooth experience with reliable products and seamless service.
              </p>

              <p>
                Our goal is simple — enhance every drive with dependable
                accessories and long-lasting customer relationships.
              </p>
            </div>

            {/* FEATURES */}
            <div className="space-y-4 sm:space-y-5 pt-5 sm:pt-6 border-t border-white/10">
              {[
                {
                  icon: <MapPin className="text-accent-500" size={18} />,
                  title: "Prime Location",
                  desc: "Easy access in Thalassery",
                },
                {
                  icon: (
                    <ShieldCheck className="text-accent-500" size={18} />
                  ),
                  title: "Trusted Quality",
                  desc: "Reliable automotive products",
                },
                {
                  icon: <ThumbsUp className="text-accent-500" size={18} />,
                  title: "Customer First",
                  desc: "Service that builds loyalty",
                },
              ].map((f, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 sm:gap-4 group"
                >
                  <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-background group-hover:border-accent-500/50 transition shrink-0">
                    {f.icon}
                  </div>

                  <div>
                    <h4 className="text-white text-[11px] sm:text-xs uppercase tracking-widest font-medium">
                      {f.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-3 text-white text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] group hover:text-accent-500 transition"
            >
              Get in Touch

              <span className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 group-hover:border-accent-500 transition">
                <ChevronRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition"
                />
              </span>
            </a>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            {/* MAIN IMAGE */}
            {/* MAIN IMAGE */}
            <div className="relative w-full h-[260px] sm:h-[380px] md:h-[480px] lg:h-[560px] overflow-hidden border border-white/10 bg-background">
              <motion.img
                key={index}
                src={IMAGES[index]}
                alt="showcase"
                loading="lazy"
                decoding="async"
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="w-full h-full object-cover"
              />

              {/* Accent Corners */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-accent-500" />

                <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-accent-500" />
              </div>
            </div>

            {/* THUMBNAILS */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory">
              {IMAGES.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`relative snap-start w-[80px] sm:w-[95px] md:w-[110px] h-[60px] sm:h-[70px] md:h-[80px] border transition overflow-hidden flex-shrink-0 ${index === i
                      ? "border-accent-500"
                      : "border-white/10 hover:border-white/30"
                    }`}
                >
                  <img
                    src={img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover transition-opacity duration-200 ${index === i
                        ? "opacity-100"
                        : "opacity-60 hover:opacity-100"
                      }`}
                  />

                  {index === i && (
                    <div className="absolute inset-0 border border-accent-500/40" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
