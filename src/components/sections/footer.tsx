import { ArrowUpRight, Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navItems, profile, socials } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-card/30">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-3">
            <a
              href="#home"
              className="flex items-center gap-2 text-lg font-bold tracking-tight"
            >
              <span className="bg-primary/10 border-primary/25 text-primary flex size-8 items-center justify-center rounded-lg border text-xs font-extrabold">
                {profile.initials}
              </span>
              <span>
                DevPortfolio
                <span className="text-primary">.ui</span>
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Portofolio pribadi yang dibangun dengan Next.js 16, shadcn/ui,
              Aceternity-style effects, Motion, dan Lucide React.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            <div>
              <p className="mb-3 text-sm font-semibold">Navigasi</p>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 text-sm font-semibold">Terhubung</p>
              <ul className="space-y-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
                    >
                      <social.icon className="size-3.5" />
                      {social.label}
                      <ArrowUpRight className="size-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 text-xs sm:flex-row">
          <p className="text-muted-foreground">
            © 2026 {profile.name}. Semua hak dilindungi.
          </p>
          <p className="text-muted-foreground inline-flex items-center gap-1.5">
            Dibangun dengan <Heart className="text-primary size-3.5" /> dan
            Next.js 16
          </p>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-muted-foreground h-7 px-2 text-xs"
          >
            <a href="#home">Kembali ke atas</a>
          </Button>
        </div>
      </div>
    </footer>
  );
}
