import {
  Brain,
  Code2,
  Database,
  GitBranch,
  Globe,
  LineChart,
  Server,
  Sparkles,
} from "lucide-react";
import { skillGroups } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";

/*
 * Category icons
 */
const categoryIcons = {
  Programming: Code2,
  "Web & Backend": Globe,
  Databases: Database,
  "Data & Visualization": LineChart,
  "Tools & Deployment": GitBranch,
};

/*
 * Individual technology icons.
 * These are Lucide icons, so no images are required.
 */
const technologyIcons: Record<
  string,
  typeof Code2
> = {
  Python: Code2,
  JavaScript: Code2,
  TypeScript: Code2,

  Flask: Server,
  "REST API": Globe,
  "REST APIs": Globe,
  HTML: Globe,
  CSS: Code2,

  MySQL: Database,
  SQLite: Database,
  PostgreSQL: Database,
  SQL: Database,
  SQLAlchemy: Database,

  "AI / ML": Brain,
  "Machine Learning": Brain,
  AI: Brain,

  Matplotlib: LineChart,
  Pandas: LineChart,
  NumPy: LineChart,

  Git: GitBranch,
  GitHub: GitBranch,
  "VS Code": Code2,

  Docker: Server,
};

/*
 * Small descriptions for technologies.
 * Only commonly used technologies in your portfolio are included.
 */
const technologyDescriptions: Record<string, string> = {
  Python: "Programming language",
  SQL: "Database querying",
  JavaScript: "Web development",
  TypeScript: "Type-safe development",

  Flask: "Python backend framework",
  "REST API": "Backend API development",
  "REST APIs": "Backend API development",
  HTML: "Web structure",
  CSS: "Web styling",

  MySQL: "Relational database",
  SQLite: "Lightweight database",
  PostgreSQL: "Relational database",
  SQLAlchemy: "Python database toolkit",

  "AI / ML": "Artificial intelligence",
  "Machine Learning": "Machine learning",
  AI: "Artificial intelligence",

  Matplotlib: "Data visualization",
  Pandas: "Data analysis",
  NumPy: "Numerical computing",

  Git: "Version control",
  GitHub: "Code hosting",
  "VS Code": "Development environment",

  Docker: "Containerization",
};

function getTechnologyIcon(name: string) {
  return technologyIcons[name] ?? Sparkles;
}

function getTechnologyDescription(
  name: string,
  category: string,
) {
  return (
    technologyDescriptions[name] ??
    category
  );
}

export function Skills() {
  const ref = useReveal<HTMLElement>(0.06);

  /*
   * Flatten the existing skillGroups data.
   *
   * Example:
   *
   * Programming
   *   Python
   *   SQL
   *
   * becomes individual technology cards.
   */
  const technologies = skillGroups.flatMap(
    (group) =>
      group.skills.map((skill) => ({
        name: skill,
        category: group.title,
      })),
  );

  return (
    <section
      id="skills"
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
          top-10
          -z-10
          h-80
          w-80
          rounded-full
          bg-primary/6
          blur-[130px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-48
          bottom-10
          -z-10
          h-80
          w-80
          rounded-full
          bg-primary/4
          blur-[130px]
        "
      />

      {/* =========================================
          HEADING
          ========================================= */}

      <SectionHeading
        eyebrow="Toolkit"
        title="Technology Stack"
        description="Technologies and tools I use to build practical software, backend systems, database applications, and AI-driven solutions."
      />

      {/* =========================================
          TECHNOLOGY GRID
          ========================================= */}

      <div
        className="
          mt-12
          grid
          gap-4
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {technologies.map(
          (technology, index) => {
            const Icon = getTechnologyIcon(
              technology.name,
            );

            return (
              <article
                key={`${technology.name}-${index}`}
                data-reveal
                className="
                  reveal
                  group
                  relative
                  overflow-hidden
                  rounded-2xl
                  border
                  border-border
                  bg-card/60
                  p-6
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-primary/40
                  hover:bg-card
                  hover:shadow-[0_20px_60px_-25px_rgba(220,38,38,0.35)]
                "
              >
                {/* =================================
                    TOP CRIMSON LINE
                    ================================= */}

                <div
                  className="
                    absolute
                    left-0
                    right-0
                    top-0
                    h-px
                    bg-gradient-to-r
                    from-transparent
                    via-primary
                    to-transparent
                    opacity-0
                    transition-opacity
                    duration-300
                    group-hover:opacity-100
                  "
                />

                {/* =================================
                    SUBTLE HOVER GLOW
                    ================================= */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-12
                    -top-12
                    h-32
                    w-32
                    rounded-full
                    bg-primary/8
                    opacity-0
                    blur-3xl
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* =================================
                    ICON
                    ================================= */}

                <div
                  className="
                    relative
                    mx-auto
                    grid
                    h-14
                    w-14
                    place-items-center
                    rounded-2xl
                    border
                    border-border
                    bg-background/60
                    text-primary
                    transition-all
                    duration-300
                    group-hover:border-primary/40
                    group-hover:bg-primary/10
                    group-hover:shadow-[0_0_25px_-8px_rgba(220,38,38,0.9)]
                  "
                >
                  <Icon className="h-6 w-6" />
                </div>

                {/* =================================
                    TECHNOLOGY NAME
                    ================================= */}

                <h3
                  className="
                    relative
                    mt-5
                    text-center
                    text-lg
                    font-semibold
                    tracking-tight
                    text-foreground
                    transition-colors
                    duration-300
                    group-hover:text-primary
                  "
                >
                  {technology.name}
                </h3>

                {/* =================================
                    DESCRIPTION
                    ================================= */}

                <p
                  className="
                    relative
                    mt-1.5
                    text-center
                    text-sm
                    text-muted-foreground
                  "
                >
                  {getTechnologyDescription(
                    technology.name,
                    technology.category,
                  )}
                </p>

                {/* =================================
                    CATEGORY
                    ================================= */}

                <div className="relative mt-5 flex justify-center">
                  <span
                    className="
                      rounded-full
                      border
                      border-border
                      bg-background/40
                      px-3
                      py-1
                      text-[10px]
                      font-medium
                      uppercase
                      tracking-[0.12em]
                      text-muted-foreground
                      transition-colors
                      duration-300
                      group-hover:border-primary/20
                      group-hover:text-primary
                    "
                  >
                    {technology.category}
                  </span>
                </div>

                {/* =================================
                    BOTTOM ACCENT
                    ================================= */}

                <div
                  className="
                    absolute
                    bottom-0
                    left-1/2
                    h-px
                    w-0
                    -translate-x-1/2
                    bg-primary
                    transition-all
                    duration-500
                    group-hover:w-16
                  "
                />
              </article>
            );
          },
        )}
      </div>

      {/* =========================================
          CORE FOCUS
          ========================================= */}

      <div
        data-reveal
        className="
          reveal
          relative
          mt-6
          overflow-hidden
          rounded-2xl
          border
          border-primary/20
          bg-card/50
          p-6
          backdrop-blur-sm
          sm:p-8
        "
      >
        {/* Crimson side accent */}
        <div
          className="
            absolute
            bottom-0
            left-0
            top-0
            w-1
            bg-primary
          "
        />

        <div
          className="
            flex
            flex-col
            gap-6
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div>
            <div className="flex items-center gap-3">
              <span
                className="
                  h-px
                  w-7
                  bg-primary
                "
              />

              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-primary
                "
              >
                Core Focus
              </p>
            </div>

            <h3
              className="
                mt-3
                text-xl
                font-semibold
                tracking-tight
                sm:text-2xl
              "
            >
              Python • SQL • Backend • AI
            </h3>

            <p
              className="
                mt-2
                max-w-2xl
                text-sm
                leading-7
                text-muted-foreground
              "
            >
              Building database-driven applications,
              backend systems, and practical AI-powered
              solutions using Python and SQL.
            </p>
          </div>

          <div
            className="
              flex
              w-fit
              shrink-0
              items-center
              gap-3
              rounded-xl
              border
              border-primary/20
              bg-primary/5
              px-4
              py-3
            "
          >
            <Brain className="h-5 w-5 text-primary" />

            <div>
              <p className="text-sm font-semibold">
                AI & Data
              </p>

              <p
                className="
                  mt-0.5
                  text-[10px]
                  text-muted-foreground
                "
              >
                Current Focus
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}