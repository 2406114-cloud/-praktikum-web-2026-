"use client";

import * as React from "react";
import { Check, ExternalLink, FolderGit2 } from "lucide-react";

import { AnimatedCard } from "@/components/aceternity/animated-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "@/lib/data";

export function Projects() {
  const [activeFilter, setActiveFilter] = React.useState<ProjectFilter>("Semua");
  const [selected, setSelected] = React.useState<Project | null>(null);

  const filtered =
    activeFilter === "Semua"
      ? projects
      : projects.filter((project) => project.tags.includes(activeFilter));

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Portofolio"
          title="Proyek Unggulan"
          description="Kumpulan pekerjaan yang menggabungkan komponen aksesibel, animasi halus, dan performa yang tetap ringan."
        />

        <div
          role="group"
          aria-label="Filter proyek berdasarkan teknologi"
          className="flex flex-wrap gap-2"
        >
          {projectFilters.map((filter) => {
            const isActive = filter === activeFilter;
            return (
              <Button
                key={filter}
                type="button"
                size="sm"
                variant={isActive ? "default" : "outline"}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={isActive ? "font-semibold" : "bg-card/60"}
              >
                {filter}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, index) => {
          const Icon = project.icon;
          return (
            <AnimatedCard
              key={`${activeFilter}-${project.slug}`}
              delay={index * 0.06}
            >
              <Card className="group bg-card/70 hover:border-primary/50 h-full justify-between transition-colors">
                <CardHeader>
                  <CardAction>
                    <span className="text-muted-foreground font-mono text-xs">
                      {project.year}
                    </span>
                  </CardAction>
                  <div className="bg-primary/10 border-primary/20 mb-2 flex size-10 items-center justify-center rounded-lg border">
                    <Icon className="text-primary size-5" />
                  </div>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="bg-background/40 text-muted-foreground"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelected(project)}
                    className="text-primary hover:text-primary w-full justify-between hover:bg-accent/60"
                  >
                    Detail Proyek
                    <ExternalLink className="size-4" />
                  </Button>
                </CardFooter>
              </Card>
            </AnimatedCard>
          );
        })}
      </div>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelected(null);
          }
        }}
      >
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
          {selected ? (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <span className="bg-primary/10 border-primary/20 flex size-10 shrink-0 items-center justify-center rounded-lg border">
                    <selected.icon className="text-primary size-5" />
                  </span>
                  <div>
                    <DialogTitle>{selected.title}</DialogTitle>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {selected.role} · {selected.year}
                    </p>
                  </div>
                </div>
                <DialogDescription className="pt-2 leading-relaxed">
                  {selected.longDescription}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Sorotan pekerjaan</h3>
                <ul className="space-y-2">
                  {selected.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-muted-foreground flex items-start gap-2 text-sm"
                    >
                      <Check className="text-primary mt-0.5 size-4 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selected.tech.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>

              <DialogFooter className="pt-2">
                <Button asChild variant="outline" size="sm">
                  <a
                    href={selected.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FolderGit2 className="size-4" />
                    Repositori
                  </a>
                </Button>
                <Button asChild size="sm">
                  <a
                    href={selected.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                    <ExternalLink className="size-4" />
                  </a>
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
