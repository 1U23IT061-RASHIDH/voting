import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function PhilosophySection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative bg-ivory text-obsidian py-24 sm:py-32 lg:py-40 px-6 sm:px-10 lg:px-14 overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Editorial Typography */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-sapphire/50" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-sapphire font-semibold">
              Our Founding Principle
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-medium leading-[1.04] tracking-[-0.01em] text-obsidian">
            <span className="block">ONE CAMPUS.</span>
            <span className="block">ONE COMMUNITY.</span>
            <span className="block text-sapphire italic mt-1">
              EVERY VOICE MATTERS.
            </span>
          </h2>

          <p className="mt-8 text-base sm:text-lg leading-relaxed text-obsidian/75 max-w-xl font-normal">
            From lecture halls to residential quads, student governance thrives when every scholar participates. CAMPUSVOTE brings clarity, dignity, and transparency to every stage of the democratic academic experience.
          </p>

          <div className="mt-10 pt-8 border-t border-obsidian/15 grid grid-cols-3 gap-6 max-w-md">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">12k+</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-obsidian/60 mt-1">
                Eligible Scholars
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">03</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-obsidian/60 mt-1">
                Executive Offices
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-sapphire">100%</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-obsidian/60 mt-1">
                Student Led
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Architectural Photography */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-[0_30px_70px_rgba(8,11,18,0.14)] aspect-[4/3] bg-obsidian/5">
            <motion.img
              style={{ y: photoY }}
              src="/images/philosophy-quad.jpg"
              alt="Sunlit university cloister and limestone courtyard"
              className="w-full h-[112%] object-cover object-center -mt-[6%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-obsidian/10 rounded-3xl"
            />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-obsidian/55 text-right">
            The Founders&apos; Cloister · Academic Quad
          </p>
        </motion.div>
      </div>
    </section>
  );
}
