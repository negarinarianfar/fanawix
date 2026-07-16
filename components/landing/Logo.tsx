type LogoProps = {
  compact?: boolean;
};

import Image from 'next/image';

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/Logo.png"
        alt="Fanawix Logo"
        width={42}
        height={42}
        priority
        className="object-contain"
      />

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