'use client';

import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Brain,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import SectionTitle from './SectionTitle';

const projects = [
  {
    title: 'CHM Beauty',
    type: 'Website redesign, service pages and ongoing technical support.',
    tag: 'Web Development',
    icon: Sparkles,
    url: 'https://chmbeauty.de',
  },
  {
    title: 'Raspberry Red Building',
    type: 'Custom author and book website with multilingual content and sales links.',
    tag: 'Custom Website',
    icon: BookOpen,
    url: 'https://raspberryredbuilding.com',
  },
  {
    title: 'Tehran Market',
    type: 'Multilingual e-commerce website with products, payment and shipping configuration.',
    tag: 'E-Commerce',
    icon: ShoppingBag,
    url: 'https://tehranmarket.de',
  },
  {
    title: 'SmartLanding AI',
    type: 'Web-based tool for analyzing landing pages and identifying improvement opportunities.',
    tag: 'AI Tool',
    icon: Brain,
    url: 'https://smartlanding-ai.streamlit.app',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-7xl px-5 py-24 lg:px-8"
    >
      <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <SectionTitle label="Featured Projects" title="Selected Work" />

        <p className="max-w-md text-sm leading-7 text-zinc-400">
          A selection of client projects and digital products across web
          development, e-commerce and intelligent applications.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map(
          ({ title, type, tag, icon: Icon, url }, index) => (
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.07,
                duration: 0.55,
              }}
              key={title}
              className="group relative min-h-[340px] overflow-hidden border border-white/10 bg-[#090a0b] p-7 transition duration-500 hover:border-gold/40"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(213,164,100,0.20),transparent_30%)] opacity-60 transition duration-500 group-hover:opacity-100" />

              <div className="absolute -right-12 -top-12 h-52 w-52 rounded-full border border-gold/10 transition duration-700 group-hover:scale-110" />
              <div className="absolute -right-4 -top-4 h-36 w-36 rounded-full border border-gold/10" />

              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-start justify-between">
                  <div className="border border-gold/25 bg-black/30 p-3">
                    <Icon className="h-6 w-6 text-gold" />
                  </div>

                  <span className="border border-white/10 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-gold">
                    {tag}
                  </span>
                </div>

                <div className="mt-auto pt-24">
                  <h3 className="font-display text-3xl text-white">
                    {title}
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-zinc-400">
                    {type}
                  </p>

                  <a
                    href={url}
                    target={url.startsWith('http') ? '_blank' : undefined}
                    rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-gold"
                  >
                    View project
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </div>
              </div>
            </motion.article>
          ),
        )}
      </div>
    </section>
  );
}