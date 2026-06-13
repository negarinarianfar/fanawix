'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/lib/animations';
import SectionTitle from './SectionTitle';

const focusAreas = [
  'Machine Learning Research',
  'Reinforcement Learning',
  'AI Solutions',
  'Decision-Making Systems',
];

export default function AILab() {
  return (
    <section
      id="ai-lab"
      className="relative z-10 mx-auto grid max-w-7xl gap-8 px-5 py-20 lg:grid-cols-[0.8fr_1.4fr]"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
      >
        <SectionTitle label="AI Lab" title="Research & Development" />
        <motion.p variants={fadeUp} className="leading-7 text-zinc-400">
          My research focuses on reinforcement learning and machine learning — building
          intelligent systems that learn, adapt, and make better decisions over time.
        </motion.p>
        <motion.ul variants={fadeUp} className="mt-6 space-y-3 text-sm text-zinc-300">
          {focusAreas.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {item}
            </li>
          ))}
        </motion.ul>
        <motion.a
          variants={fadeUp}
          href="#contact"
          className="mt-8 inline-block rounded-sm border border-gold/50 px-5 py-3 text-sm text-gold transition hover:bg-gold/10"
        >
          Discuss a Research Project
        </motion.a>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="card relative h-72 overflow-hidden rounded-md">
          <div className="hero-wave opacity-80" />
          <div className="absolute inset-0 flex items-end p-6">
            <p className="text-sm text-zinc-300">
              Business Chessboard AI applies reinforcement learning to strategic
              decision-making — one example of how research meets real-world application.
            </p>
          </div>
        </motion.div>
        <motion.div variants={fadeUp} className="mt-4">
          <div className="card rounded-md p-6 text-sm text-white transition hover:border-gold/40">
            <p className="font-semibold text-gold">Business Chessboard AI</p>
            <p className="mt-2 leading-7 text-zinc-400">
              An AI-powered system that models business decisions as strategic moves,
              using reinforcement learning to explore optimal paths forward.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
