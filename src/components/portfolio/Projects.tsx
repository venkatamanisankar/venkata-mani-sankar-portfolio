import { useState } from "react";
import {
  ArrowRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const ref = useReveal<HTMLElement>(0.12);
  const [active, setActive] = useState<Project | null>(null);

  const featuredProject = projects.find(
    (project) => project.featured,
  );

  const otherProjects = projects.filter(
    (project) => !project.featured,
  );

  return (
    <section
      id="projects"
      ref={ref}
      className="
        relative
        mx-auto
        max-w-7xl
        overflow-hidden
        px-5
        py-20
        sm:px-8
        lg:py-28
      "
    >
      {/* =========================================
          BACKGROUND
          ========================================= */}

      <div
        className="
          pointer-events-none
          absolute
          -left-48
          top-20
          -z-10
          h-80
          w-80
          rounded-full
          bg-primary/5
          blur-[130px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-48
          bottom-20
          -z-10
          h-80
          w-80
          rounded-full
          bg-primary/4
          blur-[130px]
        "
      />

      {/* =========================================
          SECTION HEADING
          ========================================= */}

      <SectionHeading
        eyebrow="Work"
        title="Featured Projects"
        description="Real-world applications built across backend development, databases, AI, data visualization and deployment."
      />

      {/* =========================================
          FEATURED PROJECT
          ========================================= */}

      {featuredProject ? (
        <div
          data-reveal
          className="reveal relative mt-12"
        >
          {/* Featured heading */}

          <div className="mb-5 flex items-center gap-3">
            <div
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-primary/25
                bg-primary/5
                px-3
                py-1.5
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.16em]
                text-primary
              "
            >
              <Sparkles className="h-3.5 w-3.5" />
              Featured Project
            </div>

            <span className="h-px flex-1 bg-border" />
          </div>

          {/* Featured container */}

          <div
            className="
              group
              relative
              overflow-hidden
              rounded-2xl
              border
              border-border
              bg-card/60
              p-1
              backdrop-blur-sm
              transition-all
              duration-500
              hover:border-primary/35
              hover:shadow-[0_25px_80px_-30px_rgba(220,38,38,0.4)]
            "
          >
            {/* Crimson top line */}

            <div
              className="
                absolute
                left-0
                right-0
                top-0
                z-10
                h-px
                bg-gradient-to-r
                from-transparent
                via-primary
                to-transparent
                opacity-60
              "
            />

            <div
              className="
                relative
                overflow-hidden
                rounded-xl
              "
            >
              <ProjectCard
                project={featuredProject}
                onOpen={setActive}
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* =========================================
          OTHER PROJECTS
          ========================================= */}

      {otherProjects.length > 0 ? (
        <div className="relative mt-14">
          {/* Section label */}

          <div
            data-reveal
            className="
              reveal
              mb-6
              flex
              items-center
              gap-3
            "
          >
            <div>
              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-primary
                "
              >
                More Work
              </p>

              <h3
                className="
                  mt-1
                  text-xl
                  font-semibold
                  tracking-tight
                "
              >
                Other Projects
              </h3>
            </div>

            <span className="h-px flex-1 bg-border" />
          </div>

          {/* Project grid */}

          <div
            className="
              grid
              gap-5
              md:grid-cols-2
            "
          >
            {otherProjects.map(
              (project, index) => (
                <div
                  key={project.id}
                  data-reveal
                  className="reveal"
                >
                  <ProjectCard
                    project={project}
                    onOpen={setActive}
                  />
                </div>
              ),
            )}
          </div>
        </div>
      ) : null}

      {/* =========================================
          PROJECT SUMMARY
          ========================================= */}

      <div
        data-reveal
        className="
          reveal
          mt-8
          grid
          gap-4
          sm:grid-cols-3
        "
      >
        <ProjectStat
          number={String(projects.length).padStart(
            2,
            "0",
          )}
          label="Projects"
          description="Built and developed"
        />

        <ProjectStat
          number="04"
          label="Core Areas"
          description="Python • SQL • Backend • AI"
        />

        <ProjectStat
          number="01"
          label="Focus"
          description="Real-world solutions"
        />
      </div>

      {/* =========================================
          PROJECT MODAL
          ========================================= */}

      <ProjectModal
        project={active}
        onClose={() => setActive(null)}
      />
    </section>
  );
}

/* ===============================================
   PROJECT STAT
   =============================================== */

function ProjectStat({
  number,
  label,
  description,
}: {
  number: string;
  label: string;
  description: string;
}) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-xl
        border
        border-border
        bg-background/30
        p-5
        transition-all
        duration-300
        hover:-translate-y-0.5
        hover:border-primary/25
        hover:bg-primary/5
      "
    >
      <div className="flex items-center justify-between">
        <span
          className="
            text-2xl
            font-semibold
            tracking-tight
            text-primary
          "
        >
          {number}
        </span>

        <ArrowRight
          className="
            h-4
            w-4
            text-muted-foreground
            transition-all
            duration-300
            group-hover:translate-x-1
            group-hover:text-primary
          "
        />
      </div>

      <h4
        className="
          mt-4
          text-sm
          font-semibold
          text-foreground
        "
      >
        {label}
      </h4>

      <p
        className="
          mt-1
          text-xs
          leading-5
          text-muted-foreground
        "
      >
        {description}
      </p>

      {/* Bottom crimson line */}

      <div
        className="
          absolute
          bottom-0
          left-5
          h-px
          w-0
          bg-primary
          transition-all
          duration-500
          group-hover:w-10
        "
      />
    </div>
  );
}