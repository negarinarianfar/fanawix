import Image from 'next/image';

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid size-[42px] shrink-0 place-items-center">
        <Image
          src="/logo-mark.webp"
          alt="Fanawix Logo"
          width={374}
          height={490}
          sizes="28px"
          priority
          className="h-9 w-auto object-contain"
        />
      </div>

      <div className="leading-none">
        <div className="text-sm font-semibold tracking-[0.45em] text-gold">
          FANAWIX
        </div>
        <div className="mt-1 text-[8px] tracking-[0.35em] text-zinc-400">
          SOFTWARE • AI • SOLUTIONS
        </div>
      </div>
    </div>
  );
}
