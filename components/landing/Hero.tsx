'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Code2, MapPin } from 'lucide-react';
import { fadeUp, stagger } from '@/lib/animations';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-32 lg:px-8"
    >
      <div className="glow-orb left-[-12%] top-[20%] h-72 w-72 bg-gold/15" />
      <div className="glow-orb right-[-8%] top-[30%] h-[420px] w-[420px] bg-gold/10" />
      <div className="hero-wave opacity-80" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:70px_70px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]"
      >
        <div>
          <motion.div
            variants={fadeUp}
            className="mb-7 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-gold md:text-xs"
          >
            <span className="h-px w-10 bg-gold/70" />
            Web · Software · Digital Solutions
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="max-w-4xl font-display text-5xl font-light leading-[1.05] text-white md:text-7xl lg:text-[78px]"
          >
            Digital solutions.
            <br />
            Built for{' '}
            <span className="text-gold">real business.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-base leading-8 text-zinc-300 md:text-lg"
          >
            Fanawix develops professional websites, custom web solutions and
            scalable digital systems for businesses, professionals and
            startups.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-gold px-7 py-3.5 text-sm font-bold text-black transition hover:bg-champagne"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-gold hover:text-gold"
            >
              Start a Project
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6 text-xs text-zinc-400"
          >
            <span className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-gold" />
              Custom development
            </span>

            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" />
              Mannheim, Germany
            </span>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="relative hidden min-h-[500px] lg:block"
        >
          <div className="absolute inset-8 border border-gold/15 bg-black/20 backdrop-blur-sm" />

          <div className="absolute left-0 top-20 w-[72%] border border-white/10 bg-black/65 p-7 shadow-2xl backdrop-blur-lg">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
              Core Services
            </p>

            <h2 className="mt-4 font-display text-3xl text-white">
              Web and software solutions designed around your business.
            </h2>

            <div className="mt-6 space-y-3 text-sm text-zinc-400">
              <p>01 — Professional websites</p>
              <p>02 — Custom web solutions</p>
              <p>03 — Maintenance and support</p>
              <p>04 — Automation and AI integration</p>
            </div>
          </div>

          <div className="absolute bottom-10 right-0 w-[65%] border border-gold/25 bg-[linear-gradient(135deg,rgba(213,164,100,0.16),rgba(0,0,0,0.7))] p-7 shadow-2xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
              Fanawix
            </p>
            <p className="mt-4 font-display text-2xl leading-snug text-white">
              From first idea to a reliable digital product.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}