import { Marquee } from "@/components/aceternity/marquee";
import { techMarquee } from "@/lib/data";

export function TechMarquee() {
  return (
    <section
      aria-label="Teknologi yang digunakan"
      className="border-b border-border/60 bg-card/30 py-6"
    >
      <p className="text-muted-foreground mb-4 text-center text-xs font-medium tracking-[0.2em] uppercase">
        Tech stack yang saya gunakan
      </p>
      <Marquee className="mx-auto max-w-5xl px-6" duration="34s">
        {techMarquee.map((tech) => (
          <span
            key={tech}
            className="text-muted-foreground flex items-center gap-2 text-sm font-medium whitespace-nowrap"
          >
            <span className="bg-primary/70 size-1.5 rounded-full" />
            {tech}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
