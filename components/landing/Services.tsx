'use client';

import { motion } from 'framer-motion';
import { Brain, Cpu, Globe2, Network } from 'lucide-react';
import { fadeUp, stagger } from '@/lib/animations';
import SectionTitle from './SectionTitle';

const services = [
  {
    icon: Globe2,
    title: 'Web Design',
    text: 'Modern, responsive websites crafted with attention to detail, performance, and brand identity.',
  },
  {
    icon: Brain,
    title: 'AI Solutions',
    text: 'Practical AI systems and intelligent tools that solve real business problems.',
  },
  {
    icon: Cpu,
    title: 'Machine Learning Research',
    text: 'Exploring and applying machine learning methods to build smarter, data-driven products.',
  },
  {
    icon: Network,
    title: 'Reinforcement Learning',
    text: 'Designing agents and decision systems that learn through interaction and feedback.',
  },
];

export default function Services() {
  return (
    <section id="services" className="relative z-10 mx-auto max-w-7xl px-5 py-20">
      <SectionTitle label="What I Do" title="Services" />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={stagger}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {services.map(({ icon: Icon, title, text }) => (
          <motion.div
            variants={fadeUp}
            key={title}
            className="card group rounded-md p-8 transition duration-300 hover:-translate-y-1 hover:border-gold/50"
          >
            <div className="mb-8 inline-flex rounded-md border border-gold/20 bg-gold/5 p-3">
              <Icon className="h-7 w-7 text-gold" />
            </div>
            <h3 className="font-display text-2xl text-white">{title}</h3>
            <p className="mt-4 min-h-20 text-sm leading-7 text-zinc-400">{text}</p>
            <a
              className="mt-5 inline-block text-sm text-gold transition group-hover:translate-x-1"
              href="#contact"
            >
              Get in touch →
            </a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
