import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { projects } from "@/content/projects";

const placeholderBackgrounds = ["#d9dce2", "#dce3e8", "#e7e1d5", "#e3e3e3", "#e7e0d9"];

export function ProjectShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = projects.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const atStart = track.scrollLeft <= 0;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      if ((event.deltaY < 0 && atStart) || (event.deltaY > 0 && atEnd)) return;
      event.preventDefault();
      track.scrollBy({ left: event.deltaY, behavior: "auto" });
    };
    track.addEventListener("wheel", handleWheel, { passive: false });
    return () => track.removeEventListener("wheel", handleWheel);
  }, []);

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
        className="flex h-[100svh] w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[42%] bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
            <Link to="/projects/$slug" params={{ slug: project.slug }} aria-label={`View ${project.name} project`} className="absolute inset-0 z-10" />
            <div className="pointer-events-none absolute bottom-10 left-6 z-20 max-w-4xl sm:bottom-14 sm:left-10 md:bottom-16 md:left-14 lg:left-16">
              <h2 className="max-w-3xl text-4xl leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-7xl">{project.name}</h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">{project.oneLiner}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-6 right-6 z-30 flex gap-2 sm:bottom-8 sm:right-8">
        <button type="button" onClick={() => goTo(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous project" className="pointer-events-auto flex h-11 w-11 items-center justify-center border border-white/60 bg-black/15 text-xl text-white backdrop-blur-sm transition-colors hover:bg-black/35 disabled:cursor-not-allowed disabled:opacity-35">←</button>
        <button type="button" onClick={() => goTo(activeIndex + 1)} disabled={activeIndex === total - 1} aria-label="Next project" className="pointer-events-auto flex h-11 w-11 items-center justify-center border border-white/60 bg-black/15 text-xl text-white backdrop-blur-sm transition-colors hover:bg-black/35 disabled:cursor-not-allowed disabled:opacity-35">→</button>
      </div>
    </div>
  );
}
