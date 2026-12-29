import { Link } from "@tanstack/react-router";
import type { Project } from "@/content/projects";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="group relative mb-6 flex min-h-[420px] aspect-[16/10] flex-col justify-end overflow-hidden bg-subtle text-white md:min-h-[520px] lg:aspect-[16/9]"
    >
      <div
        aria-hidden
        className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        style={
          project.image
            ? {
                backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.02) 20%, rgba(0,0,0,0.72) 100%), url(${project.image})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
              }
            : { background: project.preview }
        }
      />
      {!project.image ? (
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
          <span className="select-none text-[clamp(5rem,18vw,16rem)] font-medium tracking-[-0.09em] text-foreground/[0.08]">
            {project.clientMark}
          </span>
          <span className="absolute bottom-8 right-8 text-xs uppercase tracking-[0.16em] text-foreground/50">
            Visuals coming soon
          </span>
        </div>
      ) : null}
      <div className="relative z-10 max-w-4xl p-7 sm:p-10 md:p-14">
        <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.12em] text-white/75">
          <span>{project.client}</span>
          {project.caseStudy ? (
            <span className="border border-white/50 px-2 py-1 text-[10px] tracking-[0.1em]">
              Case Study
            </span>
          ) : null}
        </div>
        <h2 className="max-w-3xl text-4xl leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl">
          {project.name}
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
          {project.oneLiner}
        </p>
        <div className="mt-7 flex flex-wrap gap-x-8 gap-y-2 text-xs text-white/70 sm:text-sm">
          <span>{project.year}</span>
          <span>{project.role}</span>
          <span className="text-white">View project ↗</span>
        </div>
      </div>
    </Link>
  );
}
