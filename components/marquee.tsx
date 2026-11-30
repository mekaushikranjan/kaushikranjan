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
      className="fixed inset-x-0 bottom-3 z-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] md:bottom-8"
    >
      <div className="flex w-max animate-marquee gap-8 pl-8 text-[clamp(16px,2.2vw,36px)] font-semibold text-[#bed2eb]/40 sm:gap-12 sm:pl-12 md:gap-[70px] md:pl-[70px] lg:gap-[90px] lg:pl-[90px]">
        {[...row, ...row].map((w, i) => (
          <span key={i} className={i % 2 ? "font-serif font-normal italic text-[#bed2eb]/55" : ""}>{w}</span>
        ))}
      </div>
    </div>
  );
}
