'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeUp, stagger } from '@/lib/animations';
import Logo from './Logo';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-24"
    >
      <div className="glow-orb left-[-10%] top-[20%] h-72 w-72 bg-gold/20" />
      <div className="glow-orb right-[-5%] top-[35%] h-96 w-96 bg-gold/10" />
      <div className="hero-wave" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div variants={fadeUp} className="mb-6 flex justify-center">
          <Logo compact />
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-5xl font-light tracking-[0.42em] text-white md:text-8xl"
        >
          FANAWIX
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-5 text-xs tracking-[0.55em] text-zinc-300 md:text-sm"
        >
          SOFTWARE • AI • SOLUTIONS
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="mx-auto mt-10 max-w-2xl font-display text-4xl leading-tight text-white md:text-6xl"
        >
          Intelligent Software. <br />
          Designed for <span className="text-gold">Growth.</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-xl text-sm leading-7 text-zinc-300 md:text-base"
        >
          I&apos;m Negar Arianfar — building web experiences, AI solutions, and machine
          learning research from Mannheim, Germany.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            className="group inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3 text-sm font-bold text-black transition hover:bg-champagne"
            href="#projects"
          >
            View Projects
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </a>
          <a
            className="rounded-sm border border-white/15 px-7 py-3 text-sm font-bold text-white transition hover:border-gold hover:text-gold"
            href="#contact"
          >
            Get in Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
