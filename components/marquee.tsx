const words = [
  "Launching Soon",
  "Coming Soon",
  "Big Things Ahead",
  "Stay Tuned",
  "Almost There",
  "Something Epic Is Coming",
];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div
      aria-hidden
      className="fixed inset-x-0 bottom-4 z-10 overflow-hidden px-4 md:bottom-8 md:px-0"
    >
      {/* On small screens: static, clean, non-scrolling text */}
      <div className="flex items-center justify-center gap-2 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-[#bed2eb]/50 sm:text-xs md:hidden">
        <span>Launching Soon</span>
        <span className="text-brand">✦</span>
        <span>January 2027</span>
      </div>

      {/* On desktop/tablet: full smooth marquee ticker */}
      <div className="hidden w-max animate-marquee gap-[70px] pl-[70px] text-[clamp(18px,2.2vw,36px)] font-semibold text-[#bed2eb]/40 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] md:flex lg:gap-[90px] lg:pl-[90px]">
        {[...row, ...row].map((w, i) => (
          <span key={i} className={i % 2 ? "font-serif font-normal italic text-[#bed2eb]/55" : ""}>{w}</span>
        ))}
      </div>
    </div>
  );
}
