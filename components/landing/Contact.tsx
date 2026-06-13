'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeUp, stagger } from '@/lib/animations';

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 mx-auto max-w-7xl px-5 py-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
        className="card relative overflow-hidden rounded-md p-10 text-center shadow-gold md:p-14"
      >
        <div className="hero-wave opacity-40" />
        <div className="relative z-10">
          <motion.p variants={fadeUp} className="section-label">
            Get in Touch
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-3 font-display text-4xl text-white md:text-5xl"
          >
            Let&apos;s Build Something Intelligent.
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-lg text-sm text-zinc-400">
            Whether you need a website, an AI solution, or research collaboration — reach
            out and tell me about your project. Based in Mannheim, Germany.
          </motion.p>
          <motion.a
            variants={fadeUp}
            href="mailto:info@fanawix.com"
            className="group mt-8 inline-flex items-center gap-2 rounded-sm bg-gold px-8 py-3 text-sm font-bold text-black transition hover:bg-champagne"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
