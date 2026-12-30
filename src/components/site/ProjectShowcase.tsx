import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { projects } from "@/content/projects";

const placeholderBackgrounds = ["#d9dce2", "#dce3e8", "#e7e1d5", "#e3e3e3", "#e7e0d9"];

export function ProjectShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const wheelLockedRef = useRef(false);
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = projects.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (Math.abs(delta) < 2) return;

      const atStart = track.scrollLeft <= 1;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      if ((delta < 0 && atStart) || (delta > 0 && atEnd)) return;

      event.preventDefault();
      if (wheelLockedRef.current) return;

      const currentIndex = Math.round(track.scrollLeft / track.clientWidth);
      const nextIndex = Math.max(0, Math.min(total - 1, currentIndex + (delta > 0 ? 1 : -1)));
      if (nextIndex === currentIndex) return;

      wheelLockedRef.current = true;
      track.scrollTo({ left: nextIndex * track.clientWidth, behavior: "smooth" });
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = setTimeout(() => {
        wheelLockedRef.current = false;
      }, 850);
    };

    track.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      track.removeEventListener("wheel", handleWheel);
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    };
  }, [total]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const nextIndex = Math.max(0, Math.min(total - 1, index));
    track.scrollTo({ left: nextIndex * track.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="relative w-full">
      <div
        ref={trackRef}
        onScroll={(event) => {
          const track = event.currentTarget;
          setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
        }}
        className="flex h-[calc(100svh-53px)] w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Selected projects"
      >
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className="relative h-full min-w-full snap-start snap-always overflow-hidden text-white"
            style={{ backgroundColor: placeholderBackgrounds[index % placeholderBackgrounds.length] }}
          >
            {project.image ? (
              <img src={project.image} alt={project.imageAlt ?? project.name} className="absolute inset-0 h-full w-full object-contain" />
            ) : null}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[48%] bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
            <Link to="/projects/$slug" params={{ slug: project.slug }} aria-label={`View ${project.name} project`} className="absolute inset-0 z-10" />
            <div className="pointer-events-none absolute bottom-20 left-5 right-5 z-20 max-w-4xl sm:bottom-14 sm:left-10 sm:right-10 md:left-14 lg:left-16">
              <h2 className="max-w-3xl text-[clamp(2rem,7vw,5.25rem)] leading-[1.02] tracking-[-0.045em] text-white">{project.name}</h2>
              <p className="mt-3 max-w-2xl text-[clamp(0.875rem,1.4vw,1.125rem)] leading-relaxed text-white/95 sm:mt-4">{project.oneLiner}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-4 right-5 z-30 flex gap-2 sm:bottom-6 sm:right-8">
        <button type="button" onClick={() => goTo(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous project" className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-white/60 bg-black/20 text-xl text-white backdrop-blur-sm transition-colors hover:bg-black/40 disabled:cursor-not-allowed disabled:opacity-35">←</button>
        <button type="button" onClick={() => goTo(activeIndex + 1)} disabled={activeIndex === total - 1} aria-label="Next project" className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-white/60 bg-black/20 text-xl text-white backdrop-blur-sm transition-colors hover:bg-black/40 disabled:cursor-not-allowed disabled:opacity-35">→</button>
      </div>
    </div>
  );
}
