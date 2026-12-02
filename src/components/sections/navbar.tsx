"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { FolderGit2, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { navItems, profile } from "@/lib/data";

export function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="bg-background/70 supports-[backdrop-filter]:bg-background/50 sticky top-0 z-40 border-b border-border/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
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

        <nav
          aria-label="Navigasi utama"
          className="text-muted-foreground hidden items-center gap-1 text-sm font-medium md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-foreground rounded-md px-3 py-2 transition-colors hover:bg-accent/60"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-border bg-card/60 hidden sm:inline-flex"
          >
            <a
              href="https://github.com/example"
              target="_blank"
              rel="noreferrer"
            >
              <FolderGit2 className="size-4" />
              GitHub Profil
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-border/70 md:hidden"
          >
            <nav
              aria-label="Navigasi seluler"
              className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-3"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="hover:bg-accent hover:text-accent-foreground rounded-md px-3 py-2.5 text-sm font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://github.com/example"
                target="_blank"
                rel="noreferrer"
                className="text-primary flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium"
              >
                <FolderGit2 className="size-4" />
                GitHub Profil
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
