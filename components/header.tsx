import { Logo } from "./logo";

export const EMAIL = "mritunjaykaushik1803@gmail.com";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between px-4 pt-4 sm:px-6 sm:pt-6 md:px-12 md:pt-8 lg:px-[85px] lg:pt-[34px]">
      <a href="/" aria-label="Kaushik Ranjan">
        <Logo className="size-9 sm:size-10 md:size-11" />
      </a>

      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#dbe8fb] sm:text-sm sm:tracking-[0.2em]">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-brand" />
        </span>
        <span className="font-[family-name:var(--font-syne)] font-bold">
          January 2027
        </span>
      </div>
    </header>
  );
}
