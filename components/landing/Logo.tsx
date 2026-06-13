type LogoProps = {
  compact?: boolean;
};

export default function Logo({ compact = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-9 w-9">
        <span className="gold-gradient absolute left-1 top-4 h-1.5 w-9 -rotate-45 rounded-full" />
        <span className="absolute left-2 top-4 h-1.5 w-8 rotate-45 rounded-full bg-white" />
      </div>
      {!compact && (
        <span className="text-sm font-semibold tracking-[0.55em] text-white">FANAWIX</span>
      )}
    </div>
  );
}
