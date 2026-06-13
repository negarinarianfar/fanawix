type SectionTitleProps = {
  label: string;
  title: string;
  centered?: boolean;
};

export default function SectionTitle({ label, title, centered = false }: SectionTitleProps) {
  return (
    <div className={`mb-7 ${centered ? 'text-center' : ''}`}>
      <p className="section-label">{label}</p>
      <h2 className="mt-2 font-display text-3xl text-white md:text-4xl">{title}</h2>
    </div>
  );
}
