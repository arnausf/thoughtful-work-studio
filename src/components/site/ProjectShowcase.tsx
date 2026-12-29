import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { projects } from "@/content/projects";

export function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = projects[activeIndex];
  const total = projects.length;
  const goTo = (index: number) => setActiveIndex((index + total) % total);

  return (
    <div className="w-full">
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        aria-label={`View ${project.name} project`}
        className="group relative flex min-h-[540px] aspect-[16/10] w-full flex-col justify-end overflow-hidden bg-subtle text-white sm:min-h-[600px] lg:min-h-[680px] lg:aspect-[16/9]"
      >
        <div
          aria-hidden
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          style={{ backgroundImage: project.image ? `linear-gradient(180deg, rgba(0,0,0,0.08), rgba(0,0,0,0.72)), url(${project.image})` : `linear-gradient(180deg, rgba(0,0,0,0.12), rgba(0,0,0,0.72)), ${project.preview}`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className={`absolute inset-0 flex items-center justify-center ${project.image ? "hidden" : ""}`} aria-hidden>
          <span className="select-none text-[clamp(5rem,18vw,16rem)] font-medium tracking-[-0.09em] text-white/[0.12]">
            {project.clientMark}
          </span>
          <span className="absolute bottom-8 right-8 text-xs uppercase tracking-[0.16em] text-white/60">
            Visuals coming soon
          </span>
        </div>
        <div className="relative z-10 max-w-4xl p-7 sm:p-10 md:p-14 lg:p-16">
          <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.12em] text-white/75">
            <span>{project.client}</span>
            {project.caseStudy ? (
              <span className="border border-white/50 px-2 py-1 text-[10px] tracking-[0.1em]">
                Case Study
              </span>
            ) : null}
          </div>
          <h2 className="max-w-3xl text-4xl leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {project.name}
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
            {project.oneLiner}
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-xs text-white/70 sm:text-sm">
            <span>{project.year}</span>
            <span>{project.role}</span>
            <span className="text-white">View project ↗</span>
          </div>
        </div>
      </Link>
      <div className="mt-5 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2" aria-label="Choose project">
          {projects.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show project ${index + 1}: ${item.name}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`h-1 transition-all duration-300 ${index === activeIndex ? "w-10 bg-foreground" : "w-5 bg-border hover:bg-muted-foreground"}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="mr-2 text-xs tabular-nums text-muted-foreground">
            {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <button type="button" onClick={() => goTo(activeIndex - 1)} aria-label="Previous project" className="flex h-11 w-11 items-center justify-center border border-hairline text-lg text-foreground transition-colors hover:bg-subtle">←</button>
          <button type="button" onClick={() => goTo(activeIndex + 1)} aria-label="Next project" className="flex h-11 w-11 items-center justify-center border border-hairline text-lg text-foreground transition-colors hover:bg-subtle">→</button>
        </div>
      </div>
    </div>
  );
}
