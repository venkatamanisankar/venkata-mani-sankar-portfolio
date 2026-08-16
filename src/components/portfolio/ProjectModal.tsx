import { useEffect } from "react";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Github,
  Sparkles,
  X,
} from "lucide-react";
import type { Project } from "@/data/portfolio";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      className="
        fixed
        inset-0
        z-[60]
        flex
        items-start
        justify-center
        overflow-y-auto
        bg-background/85
        p-3
        backdrop-blur-xl
        sm:p-6
        lg:p-10
      "
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="
          animate-scale-in
          surface-card
          my-auto
          w-full
          max-w-5xl
          overflow-hidden
        "
        style={{ boxShadow: "var(--shadow-elevated)" }}
      >
        {/* Hero image */}
        <div className="relative">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1280}
            height={800}
            loading="lazy"
            className="
              h-52
              w-full
              object-cover
              sm:h-64
              lg:h-80
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-background
              via-background/20
              to-transparent
            "
          />

          {/* Status */}
          <div className="absolute left-5 top-5">
            <span
              className="
                rounded-full
                border
                border-border
                bg-background/80
                px-3
                py-1.5
                text-xs
                font-medium
                text-muted-foreground
                backdrop-blur-md
              "
            >
              {project.status ?? "Completed"}
            </span>
          </div>

          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="
              absolute
              right-5
              top-5
              grid
              h-10
              w-10
              place-items-center
              rounded-full
              border
              border-border
              bg-background/80
              text-muted-foreground
              backdrop-blur-md
              transition-all
              duration-300
              hover:border-primary/40
              hover:bg-primary/10
              hover:text-primary
            "
          >
            <X className="h-4 w-4" />
          </button>

          {/* Featured badge */}
          {project.featured ? (
            <div className="absolute bottom-5 left-5">
              <span
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  rounded-full
                  border
                  border-primary/30
                  bg-primary/10
                  px-3
                  py-1.5
                  text-xs
                  font-semibold
                  text-primary
                  backdrop-blur-md
                "
              >
                <Sparkles className="h-3.5 w-3.5" />
                Featured Project
              </span>
            </div>
          ) : null}
        </div>

        {/* Content */}
        <div className="p-5 sm:p-8 lg:p-10">
          {/* Header */}
          <div
            className="
              flex
              flex-col
              gap-5
              sm:flex-row
              sm:items-start
              sm:justify-between
            "
          >
            <div className="min-w-0">
              <h3
                className="
                  text-2xl
                  font-semibold
                  tracking-tight
                  text-foreground
                  sm:text-3xl
                "
              >
                {project.title}
              </h3>

              {project.subtitle ? (
                <p className="mt-2 text-sm font-medium text-primary sm:text-base">
                  {project.subtitle}
                </p>
              ) : null}
            </div>

            {/* Metric */}
            {project.metric ? (
              <div
                className="
                  flex
                  shrink-0
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-primary/25
                  bg-primary/5
                  px-4
                  py-3
                "
              >
                <div>
                  <p className="text-2xl font-bold tracking-tight text-gradient">
                    {project.metric.value}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {project.metric.caption}
                  </p>
                </div>
              </div>
            ) : null}
          </div>

          {/* Overview */}
          <Block title="Overview">
            <p className="max-w-4xl text-sm leading-7 text-muted-foreground sm:text-[15px]">
              {project.description}
            </p>
          </Block>

          {/* Technology */}
          <Block title="Technology">
            <div className="flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <span
                  key={technology}
                  className="
                    rounded-lg
                    border
                    border-border
                    bg-background/60
                    px-3
                    py-1.5
                    text-xs
                    font-medium
                    text-muted-foreground
                    transition-colors
                    hover:border-primary/30
                    hover:text-primary
                  "
                >
                  {technology}
                </span>
              ))}
            </div>
          </Block>

          {/* Features */}
          <Block title="Key Features">
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="
                    flex
                    items-start
                    gap-3
                    rounded-xl
                    border
                    border-border
                    bg-background/30
                    px-4
                    py-3
                    text-sm
                    text-muted-foreground
                  "
                >
                  <span
                    className="
                      mt-0.5
                      grid
                      h-5
                      w-5
                      shrink-0
                      place-items-center
                      rounded-full
                      bg-primary/10
                      text-primary
                    "
                  >
                    <Check className="h-3 w-3" />
                  </span>

                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </Block>

          {/* Contribution */}
          <Block title="My Contribution">
            <div
              className="
                rounded-2xl
                border
                border-border
                bg-accent/20
                p-5
                sm:p-6
              "
            >
              <p className="text-sm leading-7 text-muted-foreground sm:text-[15px]">
                {project.contribution}
              </p>
            </div>
          </Block>

          {/* Links */}
          <Block title="Project Links">
            <div className="flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-border
                    bg-background/60
                    px-4
                    py-2.5
                    text-sm
                    font-medium
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:border-primary/50
                    hover:bg-primary/5
                    hover:text-primary
                  "
                >
                  <Github className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-gradient-to-r
                    from-primary
                    to-secondary
                    px-4
                    py-2.5
                    text-sm
                    font-semibold
                    text-primary-foreground
                    shadow-[0_0_25px_rgba(59,130,246,0.15)]
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                  "
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}

              {!project.githubUrl && !project.liveUrl ? (
                <p className="text-sm text-muted-foreground">
                  Repository and demo links will be added soon.
                </p>
              ) : null}
            </div>
          </Block>

          {/* Bottom close */}
          <div className="mt-8 flex justify-end border-t border-border pt-6">
            <button
              type="button"
              onClick={onClose}
              className="
                rounded-xl
                border
                border-border
                bg-background/60
                px-5
                py-2.5
                text-sm
                font-medium
                text-muted-foreground
                transition-all
                duration-300
                hover:border-primary/40
                hover:text-primary
              "
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-8">
      <h4
        className="
          text-xs
          font-semibold
          uppercase
          tracking-[0.16em]
          text-muted-foreground
        "
      >
        {title}
      </h4>

      <div className="mt-3">{children}</div>
    </div>
  );
}