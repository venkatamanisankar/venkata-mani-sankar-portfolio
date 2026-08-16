import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Github,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type Props = {
  project: Project;
  onOpen: (project: Project) => void;
};

export function ProjectCard({
  project,
  onOpen,
}: Props) {
  const featured = Boolean(project.featured);

  return (
    <article
      data-reveal
      className={cn(
        `
          reveal
          group
          relative
          overflow-hidden
          rounded-2xl
          border
          border-border
          bg-card/60
          backdrop-blur-sm
          transition-all
          duration-500
          hover:-translate-y-1
          hover:border-primary/40
          hover:bg-card
          hover:shadow-[0_25px_80px_-30px_rgba(220,38,38,0.4)]
        `,
        featured && "lg:col-span-2",
      )}
    >
      {/* =========================================
          TOP CRIMSON LINE
          ========================================= */}

      <div
        className="
          absolute
          left-0
          right-0
          top-0
          z-20
          h-px
          bg-gradient-to-r
          from-transparent
          via-primary
          to-transparent
          opacity-40
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      {/* =========================================
          SUBTLE BACKGROUND GLOW
          ========================================= */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-32
          -top-32
          h-72
          w-72
          rounded-full
          bg-primary/5
          opacity-0
          blur-[100px]
          transition-opacity
          duration-700
          group-hover:opacity-100
        "
      />

      {/* =========================================
          MAIN PROJECT CONTENT
          ========================================= */}

      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`View details for ${project.title}`}
        className="relative block w-full text-left"
      >
        <div
          className={cn(
            "relative",
            featured &&
              "lg:grid lg:grid-cols-[0.9fr_1.1fr]",
          )}
        >
          {/* =====================================
              PROJECT IDENTITY PANEL
              ===================================== */}

          <div
            className={cn(
              `
                relative
                overflow-hidden
                border-b
                border-border
                p-6
                sm:p-8
              `,
              featured &&
                `
                  lg:flex
                  lg:min-h-[28rem]
                  lg:flex-col
                  lg:justify-between
                  lg:border-b-0
                  lg:border-r
                `,
            )}
          >
            {/* Large project number */}

            <div
              className="
                pointer-events-none
                absolute
                -right-3
                -top-10
                select-none
                text-[9rem]
                font-bold
                leading-none
                text-foreground/[0.025]
              "
            >
              {getProjectNumber(project)}
            </div>

            {/* Header */}

            <div className="relative flex items-center justify-between">
              <span
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-primary
                "
              >
                {featured
                  ? "Featured Project"
                  : "Project"}
              </span>

              <span
                className="
                  text-xs
                  font-medium
                  text-muted-foreground
                "
              >
                {getProjectNumber(project)}
              </span>
            </div>

            {/* Icon / code marker */}

            <div
              className="
                relative
                mt-10
                grid
                h-14
                w-14
                place-items-center
                rounded-2xl
                border
                border-border
                bg-background/50
                text-primary
                transition-all
                duration-300
                group-hover:border-primary/40
                group-hover:bg-primary/10
                group-hover:shadow-[0_0_30px_-10px_rgba(220,38,38,0.9)]
              "
            >
              <span
                className="
                  font-mono
                  text-lg
                  font-bold
                "
              >
                {"</>"}
              </span>
            </div>

            {/* Title */}

            <div className="relative mt-6">
              <h3
                className={cn(
                  `
                    font-semibold
                    tracking-tight
                    text-foreground
                    transition-colors
                    duration-300
                    group-hover:text-primary
                  `,
                  featured
                    ? "text-2xl sm:text-3xl"
                    : "text-xl sm:text-2xl",
                )}
              >
                {project.title}
              </h3>

              {project.subtitle ? (
                <p
                  className="
                    mt-2
                    text-sm
                    font-medium
                    text-primary
                  "
                >
                  {project.subtitle}
                </p>
              ) : null}
            </div>

            {/* Status */}

            {project.status ? (
              <div className="relative mt-6">
                <span
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-primary/20
                    bg-primary/5
                    px-3
                    py-1.5
                    text-xs
                    font-medium
                    text-primary
                  "
                >
                  <span
                    className="
                      h-1.5
                      w-1.5
                      rounded-full
                      bg-primary
                    "
                  />

                  {project.status}
                </span>
              </div>
            ) : null}

            {/* Featured marker */}

            {featured ? (
              <div className="relative mt-8 hidden lg:flex">
                <span
                  className="
                    inline-flex
                    items-center
                    gap-2
                    text-xs
                    text-muted-foreground
                  "
                >
                  <Sparkles className="h-3.5 w-3.5 text-primary" />

                  Featured work
                </span>
              </div>
            ) : null}
          </div>

          {/* =====================================
              PROJECT DETAILS
              ===================================== */}

          <div
            className="
              relative
              p-6
              sm:p-8
            "
          >
            {/* Description */}

            <p
              className="
                text-sm
                leading-7
                text-muted-foreground
                sm:text-[15px]
              "
            >
              {project.description}
            </p>

            {/* ===================================
                METRIC
                =================================== */}

            {project.metric ? (
              <div
                className="
                  mt-6
                  inline-flex
                  items-center
                  gap-4
                  rounded-xl
                  border
                  border-primary/20
                  bg-primary/5
                  px-4
                  py-3
                "
              >
                <div>
                  <span
                    className="
                      block
                      text-2xl
                      font-bold
                      tracking-tight
                      text-primary
                      sm:text-3xl
                    "
                  >
                    {project.metric.value}
                  </span>

                  <span
                    className="
                      text-xs
                      text-muted-foreground
                    "
                  >
                    {project.metric.caption}
                  </span>
                </div>
              </div>
            ) : null}

            {/* ===================================
                TECHNOLOGIES
                =================================== */}

            <div className="mt-7">
              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.16em]
                  text-muted-foreground
                "
              >
                Technology
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="
                      rounded-lg
                      border
                      border-border
                      bg-background/50
                      px-3
                      py-1.5
                      text-xs
                      font-medium
                      text-muted-foreground
                      transition-all
                      duration-300
                      group-hover:border-primary/20
                      group-hover:text-foreground
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* ===================================
                KEY FEATURES
                =================================== */}

            <div className="mt-7">
              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.16em]
                  text-muted-foreground
                "
              >
                Key Features
              </p>

              <ul
                className="
                  mt-3
                  grid
                  gap-2.5
                  sm:grid-cols-2
                "
              >
                {project.features
                  .slice(0, featured ? 8 : 6)
                  .map((feature) => (
                    <li
                      key={feature}
                      className="
                        flex
                        items-start
                        gap-2
                        text-xs
                        leading-5
                        text-muted-foreground
                      "
                    >
                      <Check
                        className="
                          mt-0.5
                          h-3.5
                          w-3.5
                          shrink-0
                          text-primary
                        "
                      />

                      <span>{feature}</span>
                    </li>
                  ))}
              </ul>
            </div>

            {/* View details */}

            <div
              className="
                mt-7
                flex
                items-center
                gap-2
                text-sm
                font-medium
                text-primary
                transition-all
                duration-300
                group-hover:gap-3
              "
            >
              View project details

              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </button>

      {/* =========================================
          BOTTOM ACTION BAR
          ========================================= */}

      <div
        className="
          relative
          flex
          flex-wrap
          items-center
          gap-3
          border-t
          border-border
          px-6
          py-4
          sm:px-8
        "
      >
        <ProjectLink
          url={project.githubUrl}
          label="GitHub"
          icon={<Github className="h-4 w-4" />}
        />

        <ProjectLink
          url={project.liveUrl}
          label="Live Demo"
          icon={<ExternalLink className="h-4 w-4" />}
        />

        <button
          type="button"
          onClick={() => onOpen(project)}
          className="
            ml-auto
            inline-flex
            items-center
            gap-1.5
            text-sm
            font-medium
            text-primary
            transition-all
            duration-300
            hover:gap-2.5
          "
        >
          View details

          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}

/* ===============================================
   PROJECT NUMBER
   =============================================== */

function getProjectNumber(project: Project) {
  switch (project.id) {
    case "cricketiq-live":
      return "01";

    case "crime-intelligence":
      return "02";

    case "fintrack":
      return "03";

    default:
      return "04";
  }
}

/* ===============================================
   PROJECT LINK
   =============================================== */

function ProjectLink({
  url,
  label,
  icon,
}: {
  url?: string;
  label: string;
  icon: ReactNode;
}) {
  if (!url) {
    return (
      <span
        aria-disabled="true"
        title={`${label} link coming soon`}
        className="
          inline-flex
          cursor-not-allowed
          items-center
          gap-2
          rounded-lg
          border
          border-border
          bg-background/40
          px-3.5
          py-2
          text-sm
          text-muted-foreground/40
        "
      >
        {icon}
        {label}
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      onClick={(event) =>
        event.stopPropagation()
      }
      className="
        inline-flex
        items-center
        gap-2
        rounded-lg
        border
        border-border
        bg-background/50
        px-3.5
        py-2
        text-sm
        font-medium
        text-muted-foreground
        transition-all
        duration-300
        hover:-translate-y-0.5
        hover:border-primary/40
        hover:bg-primary/5
        hover:text-primary
      "
    >
      {icon}
      {label}
    </a>
  );
}