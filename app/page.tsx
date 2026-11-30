import { Experience } from "@/components/experience";
import { Header } from "@/components/header";
import { Marquee } from "@/components/marquee";
import { Socials } from "@/components/socials";

export default function Page() {
  return (
    <>
      <div aria-hidden className="grid-lines pointer-events-none fixed inset-0 z-0 opacity-60" />
      <Header />
      <Socials />
      <Experience />
      <Marquee />
    </>
  );
}
