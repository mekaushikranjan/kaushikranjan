import { EMAIL } from "./header";

const items = [
  { label: "GitHub", href: "https://github.com/mekaushikranjan", d: "M12 .5a11.500 11.500 0 0 0-3.600 22.400c.6.100.8-.3.8-.6v-2c-3.200.7-3.900-1.500-3.900-1.500-.5-1.300-1.300-1.700-1.300-1.700-1-.7.100-.7.100-.7 1.200.1 1.800 1.200 1.800 1.200 1 1.800 2.700 1.300 3.400 1 .1-.8.4-1.300.7-1.600-2.600-.3-5.300-1.300-5.300-5.700 0-1.300.5-2.300 1.200-3.100-.1-.3-.5-1.500.1-3.100 0 0 1-.3 3.200 1.200a11 11 0 0 1 5.800 0c2.200-1.500 3.200-1.200 3.200-1.200.6 1.600.2 2.800.1 3.100.7.800 1.200 1.800 1.200 3.100 0 4.400-2.700 5.400-5.300 5.700.4.400.8 1.100.8 2.200v3.200c0 .3.200.7.800.6A11.500 11.500 0 0 0 12 .5z" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mekaushikranjan/", d: "M4.500 8.500h3.700V20H4.500zM6.300 3a2.100 2.100 0 1 1 0 4.200 2.100 2.100 0 0 1 0-4.200zM10.400 8.500h3.500v1.600c.5-.9 1.700-1.900 3.600-1.900 3.800 0 4.500 2.500 4.500 5.700V20h-3.700v-5.300c0-1.300 0-2.900-1.800-2.900s-2 1.400-2 2.800V20h-3.700z" },
];

const box =
  "grid size-10 place-items-center border border-line bg-[#081834]/40 transition hover:border-brand hover:bg-brand/30 sm:size-11 md:size-[50px] lg:size-[54px] md:hover:translate-x-1.5";

export function Socials() {
  return (
    <aside className="fixed z-20 flex gap-3 max-md:inset-x-0 max-md:bottom-16 max-md:justify-center sm:max-md:bottom-20 md:left-6 md:top-1/2 md:-translate-y-1/2 md:flex-col md:gap-4 lg:left-[85px] lg:gap-5">
      {items.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={box}>
          <svg viewBox="0 0 24 24" className="size-5 fill-white sm:size-5.5 md:size-6"><path d={s.d} /></svg>
        </a>
      ))}
      <a href={`mailto:${EMAIL}`} aria-label="Email" className={box}>
        <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-white stroke-[1.8] sm:size-5.5 md:size-6">
          <rect x="3" y="5" width="18" height="14" rx="1" />
          <path d="m3.500 6.500 8.500 7 8.500-7" />
        </svg>
      </a>
    </aside>
  );
}
