const technologies = [
  'Python',
  'PyTorch',
  'React',
  'Next.js',
  'OpenAI',
  'Docker',
  'PostgreSQL',
];

export default function TechStrip() {
  return (
    <section className="relative z-10 border-y border-white/10 bg-white/[0.025] px-5 py-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-7 text-sm text-zinc-400 md:justify-between">
        <span className="section-label">Trusted Technologies</span>
        {technologies.map((tech) => (
          <span key={tech} className="transition hover:text-zinc-200">
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}
