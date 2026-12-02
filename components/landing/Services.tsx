'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { fadeUp, stagger } from '@/lib/animations';
import { negarinStudioServicesUrl } from '@/lib/links';
import SectionTitle from './SectionTitle';

export default function Services() {
  return (
    <section
      id="services"
      className="relative z-10 scroll-mt-24 border-y border-white/5 bg-white/[0.015] px-5 py-16 lg:px-8"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
        className="mx-auto max-w-7xl"
      >
        <motion.div variants={fadeUp}>
          <SectionTitle label="Negarin Studio" title="Freelance Web Development" />
        </motion.div>
        <motion.p variants={fadeUp} className="max-w-xl text-sm leading-7 text-zinc-400">
          For website design, e-commerce development, and ongoing website support, visit Negarin Studio.
        </motion.p>
        <motion.a
          variants={fadeUp}
          href={negarinStudioServicesUrl}
          className="group mt-6 inline-flex items-center gap-2 border border-gold/50 px-5 py-3 text-sm text-gold transition hover:bg-gold/10"
        >
          Explore Negarin Studio services
          <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.a>
      </motion.div>
    </section>
  );
}
