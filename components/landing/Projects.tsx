'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import SectionTitle from './SectionTitle';

const projects = [
  { title: 'CHM Beauty', type: 'Luxury beauty brand website', tag: 'Web Design' },
  { title: 'Tehran Market', type: 'E-commerce platform', tag: 'Web Design' },
  { title: 'Business Chessboard AI', type: 'AI-powered decision system', tag: 'AI' },
];

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-7xl px-5 py-10">
      <SectionTitle label="Featured Projects" title="Selected Work" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ title, type, tag }, index) => (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
            key={title}
            className="card group overflow-hidden rounded-md transition duration-300 hover:-translate-y-1 hover:shadow-gold"
          >
            <div className="relative h-36 overflow-hidden bg-[radial-gradient(circle_at_70%_35%,rgba(213,164,100,.45),transparent_30%),linear-gradient(135deg,#151515,#050607)] p-5">
              <Sparkles className="text-gold transition group-hover:scale-110" />
              <span className="absolute right-4 top-4 rounded-full border border-gold/30 bg-black/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold">
                {tag}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="mt-1 text-xs text-zinc-500">{type}</p>
              <a href="#contact" className="mt-5 inline-block text-xs text-gold">
                View Project →
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
