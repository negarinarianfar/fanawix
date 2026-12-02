'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { fadeUp, stagger } from '@/lib/animations';

const highlights = [
  {
    text: 'M.Sc. Software Engineering',
    icon: GraduationCap,
  },
  {
    text: 'M.A. Business Management',
    icon: BriefcaseBusiness,
  },
  {
    text: 'Software & Web Developer',
    icon: Code2,
  },
  {
    text: 'Based in Mannheim, Germany',
    icon: MapPin,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10 border-y border-white/5 bg-white/[0.015] py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative min-h-[520px] overflow-hidden rounded-xl border border-gold/20 bg-[#0a0a0a]"
        >
          <Image
            src="/images/Negarin.jpg"
            alt="Negar Arianfar"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
            className="object-cover object-top transition duration-700 hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

          <div className="absolute inset-6 border border-gold/15" />

          <div className="absolute left-8 top-8 text-[10px] uppercase tracking-[0.3em] text-gold">
            About Fanawix
          </div>

          <div className="absolute bottom-8 left-8 right-8">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">
              Founder
            </p>

            <p className="mt-2 font-display text-3xl text-white">
              Negar Arianfar
            </p>

            <p className="mt-2 text-sm text-zinc-300">
              Software & Web Developer
            </p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="self-center"
        >
          <motion.p variants={fadeUp} className="section-label">
            About
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="mt-3 font-display text-4xl leading-tight text-white md:text-5xl"
          >
            About Fanawix
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-sm font-medium uppercase tracking-[0.15em] text-gold"
          >
            Independent Software & Digital Product Development
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-base leading-8 text-zinc-400"
          >
            Fanawix is an independent software and digital product development
            brand based in Mannheim, Germany.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-2xl text-base leading-8 text-zinc-400"
          >
            Founder Negar Arianfar combines software development with business
            and project management experience.
          </motion.p>

          <motion.div
            variants={stagger}
            className="mt-9 grid gap-4 sm:grid-cols-2"
          >
            {highlights.map(({ text, icon: Icon }) => (
              <motion.div
                variants={fadeUp}
                key={text}
                className="flex items-center gap-4 border border-white/10 bg-black/20 p-4 text-sm text-zinc-300"
              >
                <Icon className="h-5 w-5 shrink-0 text-gold" />
                {text}
              </motion.div>
            ))}
          </motion.div>

          <motion.a
            variants={fadeUp}
            href="#contact"
            className="mt-9 inline-flex bg-gold px-7 py-3.5 text-sm font-bold text-black transition hover:bg-champagne"
          >
            Contact Fanawix
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
