import Image from "next/image";
import { Reveal } from "../shared/Reveal";
import type { ServiceIntroItem, ServicePhase } from "./types";

type Props = {
  intro: ServiceIntroItem[];
  phases: ServicePhase[];
};

export function ServiceProcessSection({ intro, phases }: Props) {
  return (
    <section className="w-full bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-[1200px]">
        {/* statement: destacado + cuerpo */}
        <div className="max-w-[46ch] text-left">
          {intro.map((item, i) =>
            item.kind === "lead" ? (
              <Reveal
                key={i}
                as="p"
                className={`font-tight text-[clamp(1.3rem,2.4vw,2.1rem)] font-semibold leading-[1.25] text-[#07357e] [text-wrap:balance]${i > 0 ? " mt-10" : ""}`}
              >
                {item.text}
              </Reveal>
            ) : (
              <Reveal key={i} as="p" className="mt-6 text-[18px] leading-relaxed text-[#07357e]/90">
                {item.text}
              </Reveal>
            )
          )}
        </div>

        {/* fases: imagen + texto, lados alternos */}
        {phases.map((phase, i) => (
          <div key={phase.n} className="mt-20 grid items-center gap-10 md:grid-cols-2">
            <Reveal
              className={
                i % 2 === 1
                  ? "relative aspect-[4/3] overflow-hidden rounded-[6px] md:order-2"
                  : "relative aspect-[4/3] overflow-hidden rounded-[6px]"
              }
            >
              <Image
                src={phase.img}
                alt={phase.title}
                fill
                quality={85}
                sizes="(min-width: 768px) 580px, 100vw"
                className="object-cover"
              />
            </Reveal>

            <Reveal
              className={
                i % 2 === 1
                  ? "space-y-4 text-[16px] leading-relaxed text-[#07357e] md:order-1"
                  : "space-y-4 text-[16px] leading-relaxed text-[#07357e]"
              }
              delay={120}
            >
              <p className="font-tight text-[15px] font-semibold tracking-wide text-[#0a6ea8]">
                {phase.n} — {phase.title}
              </p>
              <p>{phase.body}</p>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
