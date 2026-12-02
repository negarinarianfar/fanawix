'use client';

import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/lib/animations';
import SectionTitle from './SectionTitle';

const steps = [
  { title: 'Discovery', text: 'Define the problem and identify who the product is for.' },
  { title: 'Prototyping', text: 'Explore the concept and try out the core interactions.' },
  { title: 'Development', text: 'Turn the concept into working software.' },
  { title: 'Internal Testing', text: 'Evaluate the build and identify issues in private.' },
  { title: 'Iteration', text: 'Refine the product based on what testing reveals.' },
];

export default function Process() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-5 py-12">
      <SectionTitle label="How Fanawix Works" title="Product Development Process" />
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
