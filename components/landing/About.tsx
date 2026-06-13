'use client';

import { motion } from 'framer-motion';
import { Brain, Cpu, Globe2, MapPin, Network } from 'lucide-react';
import { fadeUp, stagger } from '@/lib/animations';

const highlights = [
  { text: 'Web Design', icon: Globe2 },
  { text: 'AI Solutions', icon: Brain },
  { text: 'Machine Learning Research', icon: Cpu },
  { text: 'Reinforcement Learning', icon: Network },
  { text: 'Mannheim, Germany', icon: MapPin },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[0.7fr_1fr_0.8fr]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="card aspect-[4/5] overflow-hidden rounded-md bg-[radial-gradient(circle_at_50%_25%,rgba(213,164,100,.28),transparent_25%),linear-gradient(#151515,#08090a)]"
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
      >
        <motion.p variants={fadeUp} className="section-label">
          About
        </motion.p>
        <motion.h2 variants={fadeUp} className="mt-2 font-display text-4xl text-white">
          Negar Arianfar
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-3 text-sm text-gold">
          Software Engineer • AI Researcher • Web Designer
        </motion.p>
        <motion.p variants={fadeUp} className="mt-6 leading-8 text-zinc-400">
          Based in Mannheim, Germany, I work at the intersection of web design, AI
          solutions, and machine learning research. My focus is on reinforcement learning
          and building intelligent systems that help businesses and founders make better
          decisions.
        </motion.p>
        <motion.a
          variants={fadeUp}
          href="#contact"
          className="mt-7 inline-block rounded-sm bg-gold px-6 py-3 text-sm font-bold text-black transition hover:bg-champagne"
        >
          Work With Me
        </motion.a>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
        className="space-y-4 self-center"
      >
        {highlights.map(({ text, icon: Icon }) => (
          <motion.div
            variants={fadeUp}
            key={text}
            className="flex items-center gap-4 text-sm text-zinc-300"
          >
            <Icon className="h-5 w-5 shrink-0 text-gold" />
            {text}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
