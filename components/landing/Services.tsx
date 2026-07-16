'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Code2,
  Settings2,
  Store,
} from 'lucide-react';
import { fadeUp, stagger } from '@/lib/animations';
import SectionTitle from './SectionTitle';

const services = [
  {
    icon: Store,
    number: '01',
    title: 'Web Development',
    text: 'Professional, responsive and conversion-focused websites for businesses, professionals and local service providers.',
  },
  {
    icon: Code2,
    number: '02',
    title: 'Custom Web Solutions',
    text: 'Booking systems, customer portals, forms, integrations and web-based tools developed around your workflow.',
  },
  {
    icon: Settings2,
    number: '03',
    title: 'Maintenance & Support',
    text: 'Technical maintenance, updates, performance improvements, troubleshooting and long-term website support.',
  },
  {
    icon: Bot,
    number: '04',
    title: 'Automation & AI',
    text: 'Practical process automation, software integration and carefully selected AI-supported digital solutions.',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative z-10 border-y border-white/5 bg-white/[0.015] py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            label="What We Do"
            title="Solutions that create impact"
          />

          <p className="max-w-md text-sm leading-7 text-zinc-400">
            Fanawix combines web development, technical implementation and
            business-focused thinking to build reliable digital solutions.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map(({ icon: Icon, number, title, text }) => (
            <motion.article
              variants={fadeUp}
              key={title}
              className="group relative min-h-[360px] bg-[#08090a] p-7 transition duration-300 hover:bg-[#0d0e10]"
            >
              <div className="flex items-start justify-between">
                <div className="inline-flex border border-gold/25 bg-gold/5 p-3">
                  <Icon className="h-7 w-7 text-gold" />
                </div>

                <span className="text-xs tracking-[0.2em] text-zinc-600">
                  {number}
                </span>
              </div>

              <h3 className="mt-10 font-display text-2xl text-white">
                {title}
              </h3>

              <p className="mt-5 text-sm leading-7 text-zinc-400">{text}</p>

              <a
                href="#contact"
                className="absolute bottom-7 left-7 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-gold"
              >
                Discuss your project
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}