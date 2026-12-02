import {
  Briefcase,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  Zap,
} from "lucide-react";

import { GlowCard } from "@/components/aceternity/glow-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { profile, skillGroups } from "@/lib/data";

const highlights = [
  {
    icon: Briefcase,
    title: "3+ tahun",
    description: "Membangun produk web produksi",
  },
  {
    icon: Zap,
    title: "Frontend & UI",
    description: "Fokus pada performa dan detail",
  },
  {
    icon: MapPin,
    title: "Bandung",
    description: "Terbuka untuk remote maupun on-site",
  },
  {
    icon: GraduationCap,
    title: "S1 Informatika",
    description: "Lulus 2023 dengan fokus rekayasa web",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="border-b border-border/60 bg-card/20"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-5xl px-6 py-20">
        <SectionHeading
          eyebrow="Tentang Saya"
          title="Detail kecil yang membuat antarmuka terasa tepat"
          description="Saya menikmati pekerjaan di persimpangan desain dan rekayasa: menerjemahkan ide menjadi komponen yang konsisten, aksesibel, dan menyenangkan digunakan."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          <GlowCard className="lg:col-span-3">
            <div className="space-y-5 p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <div className="from-primary/30 to-primary/5 border-primary/25 text-primary flex size-14 shrink-0 items-center justify-center rounded-full border bg-gradient-to-br text-lg font-extrabold">
                  {profile.initials}
                </div>
                <div>
                  <p className="text-base font-semibold">{profile.name}</p>
                  <p className="text-muted-foreground text-sm">
                    {profile.role}
                  </p>
                </div>
              </div>

              {profile.bio.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-muted-foreground text-sm leading-relaxed sm:text-base"
                >
                  {paragraph}
                </p>
              ))}

              <div className="flex flex-wrap gap-2 pt-1">
                <Button asChild size="sm">
                  <a href="#contact">
                    <Sparkles className="size-4" />
                    Mari bekerja sama
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="size-4" />
                    Email
                  </a>
                </Button>
              </div>
            </div>
          </GlowCard>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {highlights.map((item) => (
              <GlowCard key={item.title}>
                <div className="space-y-2 p-5">
                  <item.icon className="text-primary size-5" />
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </GlowCard>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-card/60 rounded-xl border border-border p-5"
            >
              <div className="mb-4 flex items-center gap-2">
                <group.icon className="text-primary size-4" />
                <h3 className="text-sm font-semibold">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
