import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Info, Users, BarChart3, ScrollText, ArrowUpRight } from "lucide-react";

const SERVICES = [
  {
    id: "election-info",
    title: "Election Information",
    description: "Timeline, eligibility rules, and demo electoral commission guidelines.",
    icon: Info,
    path: "/election",
  },
  {
    id: "candidate-profiles",
    title: "Candidate Profiles",
    description: "Meet the presidential, academic, and treasury nominees.",
    icon: Users,
    path: "/candidates",
  },
  {
    id: "live-results",
    title: "Live Results",
    description: "Explore real-time demo vote tallies stored in your browser.",
    icon: BarChart3,
    path: "/results",
  },
  {
    id: "manifestos",
    title: "Manifestos",
    description: "Read detailed policy pledges and campus reform proposals.",
    icon: ScrollText,
    path: "/candidates?tab=manifestos",
  },
];

function ServiceCard({ service, index, onNavigate }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const Icon = service.icon;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 9,
      rotateY: x * 9,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={() => onNavigate(service.path)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      whileHover={{ y: -6, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      style={{ transformStyle: "preserve-3d", perspective: 900 }}
      className="group glass-service-card rounded-2xl p-5 sm:p-6 text-left relative overflow-hidden transition-colors hover:border-champagne/50 hover:shadow-[0_22px_48px_rgba(4,7,15,0.75),0_0_28px_rgba(217,188,131,0.16)]"
    >
      {/* Subtle gold sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-champagne/10 via-transparent to-sapphire/20"
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-champagne/20 to-sapphire/50 border border-champagne/40 flex items-center justify-center text-champagne shadow-[0_0_20px_rgba(217,188,131,0.15)] group-hover:scale-105 transition-transform duration-300">
          <Icon className="w-6 h-6 stroke-[1.75]" />
        </div>
        <ArrowUpRight className="w-4 h-4 text-platinum/40 group-hover:text-champagne group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>

      <h3 className="relative z-10 mt-5 font-serif text-xl sm:text-[22px] font-semibold text-ivory group-hover:text-champagne transition-colors">
        {service.title}
      </h3>
      <p className="relative z-10 mt-1.5 text-xs sm:text-[13px] leading-relaxed text-platinum/70">
        {service.description}
      </p>

      <div className="relative z-10 mt-4 pt-3 border-t border-platinum/10 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-champagne/85 font-medium">
        <span>Explore</span>
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
      </div>
    </motion.button>
  );
}

export default function UniversityServices() {
  const navigate = useNavigate();

  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="university-services-heading"
      className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-9 relative overflow-hidden"
    >
      {/* Top hairline reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-champagne/55 to-transparent"
      />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-2">
            <span className="h-px w-5 bg-champagne" />
            <span className="text-[10px] uppercase tracking-[0.26em] text-champagne font-semibold">
              Portal Directory
            </span>
          </div>
          <h2
            id="university-services-heading"
            className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-ivory"
          >
            UNIVERSITY SERVICES
          </h2>
          <p className="mt-1 text-sm text-platinum/75">
            Explore our election features.
          </p>
        </div>

        <span className="text-[11px] uppercase tracking-[0.2em] text-platinum/55">
          4 Interactive Modules
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {SERVICES.map((service, index) => (
          <ServiceCard
            key={service.id}
            service={service}
            index={index}
            onNavigate={(path) => navigate(path)}
          />
        ))}
      </div>
    </motion.section>
  );
}
