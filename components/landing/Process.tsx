'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/lib/animations';
import SectionTitle from './SectionTitle';

const steps = [
  { title: 'Discovery', text: 'Understand your goals, audience, and constraints.' },
  { title: 'Design', text: 'Shape the experience with clarity and purpose.' },
  { title: 'Development', text: 'Build with modern tools and solid engineering.' },
  { title: 'Launch', text: 'Deploy and ensure everything works smoothly.' },
  { title: 'Growth', text: 'Iterate and improve based on real feedback.' },
];

export default function Process() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-5 py-12">
      <SectionTitle label="How I Work" title="From Idea to Impact" />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
        className="grid gap-5 md:grid-cols-5"
      >
        {steps.map((step, i) => (
          <motion.div
            variants={fadeUp}
            key={step.title}
            className="border-t border-white/15 pt-5 transition hover:border-gold/40"
          >
            <span className="text-xs text-gold">0{i + 1}</span>
            <h3 className="mt-3 font-semibold text-white">{step.title}</h3>
            <p className="mt-2 text-xs leading-6 text-zinc-500">{step.text}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
