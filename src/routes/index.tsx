import { createFileRoute, Link } from "@tanstack/react-router";
import { Section, Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { ProjectShowcase } from "@/components/site/ProjectShowcase";
import { education, experience } from "@/content/experience";

const title = "Arnau Sebastià — Product Designer";
const description =
  "Product Designer and UX/UI Designer helping complex digital projects move forward through collaboration, adaptability and thoughtful design.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Section id="selected-projects" eyebrow="Selected work" size="wide" className="pt-12 md:pt-16">
        <ProjectShowcase />
      </Section>

      <Section eyebrow="A little about how I work" size="wide" className="border-t border-hairline">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.65fr)] md:items-end md:gap-16">
          <Reveal
            as="h2"
            className="max-w-4xl text-3xl leading-[1.15] tracking-tight text-foreground md:text-4xl lg:text-5xl"
          >
            Good design is more than the final screen. It’s the thinking, collaboration and decisions behind it.
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
              I care about understanding the context, working openly with other disciplines and making complex experiences feel clear and intuitive.
            </p>
            <Link to="/manifesto" className="link-underline mt-7 inline-block text-sm text-foreground">
              More about how I think →
            </Link>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="Experience" size="wide">
        <div className="max-w-5xl">
          <ul>
            {experience.map((item, index) => (
              <li
                key={`${item.company}-${item.dates}`}
                className={`grid gap-3 border-t border-hairline py-6 md:grid-cols-[11rem_minmax(0,1fr)_14rem] md:gap-10 ${
                  index === 0 ? "md:py-8" : ""
                }`}
              >
                <span className="text-sm text-muted-foreground">{item.dates}</span>
                <div>
                  <h2 className="text-base tracking-tight text-foreground md:text-lg">
                    {item.company}
                  </h2>
                  <p className="mt-1 text-sm text-foreground md:hidden">{item.role}</p>
                  {item.description ? (
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  ) : null}
                  {item.clients ? (
                    <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground">
                      <span className="text-foreground">Selected clients:</span>{" "}
                      {item.clients.join(", ")}.
                    </p>
                  ) : null}
                </div>
                <span className="hidden text-sm text-muted-foreground md:block">{item.role}</span>
              </li>
            ))}
          </ul>

          <div className="mt-14">
            <div className="eyebrow mb-6">Education</div>
            <div className="grid gap-3 border-t border-hairline py-6 md:grid-cols-[11rem_minmax(0,1fr)_14rem] md:gap-10">
              <span className="text-sm text-muted-foreground">{education.dates}</span>
              <h2 className="text-base tracking-tight text-foreground md:text-lg">
                {education.institution}
              </h2>
              <span className="text-sm text-muted-foreground">{education.qualification}</span>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
