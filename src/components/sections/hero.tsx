import { ArrowDown, ExternalLink, MapPin, Sparkles } from "lucide-react";

import { Spotlight } from "@/components/aceternity/spotlight";
import { TextGenerateEffect } from "@/components/aceternity/text-generate-effect";
import { MovingBorderButton } from "@/components/aceternity/moving-border-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { socials, profile } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border/60"
    >
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="#38bdf8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(30,42,68,0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,42,68,0.45)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
        <Badge
          variant="outline"
          className="border-primary/30 bg-primary/10 text-primary mb-6 gap-2 px-3 py-1"
        >
          <span className="relative flex size-2">
            <span className="bg-primary absolute inline-flex size-full animate-ping rounded-full opacity-75" />
            <span className="bg-primary relative inline-flex size-2 rounded-full" />
          </span>
          {profile.availability}
        </Badge>

        <p className="text-muted-foreground mb-3 flex items-center justify-center gap-2 text-sm font-medium">
          <Sparkles className="text-primary size-4" />
          <TextGenerateEffect words={profile.role} />
        </p>

        <h1 className="from-foreground to-muted-foreground mx-auto max-w-3xl bg-gradient-to-b bg-clip-text text-4xl font-extrabold tracking-tight text-balance text-transparent md:text-6xl">
          {profile.headline}
        </h1>

        <p className="text-muted-foreground mx-auto mt-6 max-w-2xl leading-relaxed text-pretty">
          Eksplorasi kombinasi komponen aksesibel dari shadcn/ui dengan efek
          visual dan animasi halus ala Aceternity UI di atas kerangka kerja
          Next.js 16.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <MovingBorderButton>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              <a href="#projects">
                Lihat Karya Proyek
                <ArrowDown className="size-4" />
              </a>
            </Button>
          </MovingBorderButton>
          <Button asChild variant="outline" size="lg">
            <a href="#contact">
              Hubungi Saya
              <ExternalLink className="size-4" />
            </a>
          </Button>
        </div>

        <div className="text-muted-foreground mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="text-primary size-4" />
            {profile.location}
          </span>
          <span className="bg-border hidden h-4 w-px sm:block" />
          <div className="flex items-center gap-1">
            {socials.map((social) => (
              <Button
                key={social.label}
                asChild
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground size-8"
              >
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  <social.icon className="size-4" />
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
