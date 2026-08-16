import {
  ArrowUpRight,
  Brain,
  Database,
  Server,
  Sparkles,
} from "lucide-react";
import { aboutCards, profile } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";

const icons = {
  server: Server,
  database: Database,
  brain: Brain,
};

export function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="about"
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
          BACKGROUND RED GLOW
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
          bg-primary/7
          blur-[120px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-48
          bottom-10
          -z-10
          h-72
          w-72
          rounded-full
          bg-primary/5
          blur-[120px]
        "
      />

      {/* =========================================
          SECTION HEADING
          ========================================= */}

      <SectionHeading
        eyebrow="Profile"
        title="About Me"
        description="A little about who I am, what I build, and the areas of software development I'm most interested in."
      />

      {/* =========================================
          MAIN ABOUT AREA
          ========================================= */}

      <div
        className="
          mt-12
          grid
          gap-5
          lg:grid-cols-[1.25fr_0.75fr]
        "
      >
        {/* =======================================
            MAIN ABOUT CARD
            ======================================= */}

        <article
          data-reveal
          className="
            reveal
            surface-card
            group
            relative
            overflow-hidden
            p-7
            sm:p-9
          "
        >
          {/* Top red line */}
          <div
            className="
              absolute
              left-0
              right-0
              top-0
              h-px
              bg-gradient-to-r
              from-transparent
              via-primary/70
              to-transparent
              opacity-70
            "
          />

          {/* Decorative glow */}
          <div
            className="
              pointer-events-none
              absolute
              -right-16
              -top-16
              h-40
              w-40
              rounded-full
              bg-primary/5
              blur-3xl
              transition-opacity
              duration-500
              group-hover:bg-primary/10
            "
          />

          <div className="relative">
            {/* Label */}
            <div
              className="
                inline-flex
                items-center
                gap-2
                text-xs
                font-semibold
                uppercase
                tracking-[0.18em]
                text-primary
              "
            >
              <span
                className="
                  grid
                  h-7
                  w-7
                  place-items-center
                  rounded-lg
                  border
                  border-primary/20
                  bg-primary/5
                "
              >
                <Sparkles className="h-3.5 w-3.5" />
              </span>

              My Approach
            </div>

            {/* Heading */}
            <h3
              className="
                mt-6
                max-w-2xl
                text-2xl
                font-semibold
                leading-tight
                tracking-tight
                sm:text-3xl
              "
            >
              Turning real-world problems into{" "}
              <span className="text-gradient">
                practical software.
              </span>
            </h3>

            {/* Description */}
            <p
              className="
                mt-5
                max-w-2xl
                text-sm
                leading-7
                text-muted-foreground
                sm:text-base
                sm:leading-8
              "
            >
              {profile.about}
            </p>

            <p
              className="
                mt-5
                max-w-2xl
                text-sm
                leading-7
                text-muted-foreground
                sm:text-base
                sm:leading-8
              "
            >
              I enjoy working on applications where software, data,
              and problem-solving come together. My focus is on
              building systems that are practical, maintainable,
              and useful to the people who use them.
            </p>

            {/* Technology stack */}
            <div className="mt-8">
              <p
                className="
                  mb-3
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-muted-foreground
                "
              >
                Core Technologies
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Python",
                  "SQL",
                  "Flask",
                  "MySQL",
                  "SQLite",
                  "AI / ML",
                ].map((technology) => (
                  <span
                    key={technology}
                    className="
                      rounded-full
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
                      hover:-translate-y-0.5
                      hover:border-primary/40
                      hover:bg-primary/5
                      hover:text-primary
                    "
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* =======================================
            QUICK PROFILE
            ======================================= */}

        <article
          data-reveal
          className="
            reveal
            surface-card
            group
            relative
            overflow-hidden
            p-7
            sm:p-8
          "
        >
          {/* Red accent */}
          <div
            className="
              absolute
              right-0
              top-0
              h-24
              w-24
              rounded-full
              bg-primary/5
              blur-3xl
              transition-all
              duration-500
              group-hover:bg-primary/10
            "
          />

          <div className="relative">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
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
                  Quick Profile
                </p>

                <h3 className="mt-2 text-xl font-semibold tracking-tight">
                  Developer at a glance
                </h3>
              </div>

              <div
                className="
                  grid
                  h-10
                  w-10
                  shrink-0
                  place-items-center
                  rounded-xl
                  border
                  border-primary/20
                  bg-primary/5
                  text-primary
                  transition-all
                  duration-300
                  group-hover:border-primary/40
                  group-hover:bg-primary/10
                "
              >
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>

            {/* Details */}
            <div className="mt-8 space-y-6">
              <ProfileItem
                label="Education"
                value="B.Tech — Computer Science & Engineering"
                description="Dhanalakshmi Srinivasan University"
              />

              <Divider />

              <ProfileItem
                label="Primary Focus"
                value="Python • SQL • Backend • AI"
              />

              <Divider />

              <ProfileItem
                label="Current Stage"
                value="Final-year Computer Science Engineering Student"
              />

              <Divider />

              <ProfileItem
                label="Based In"
                value="Andhra Pradesh, India"
              />
            </div>
          </div>
        </article>
      </div>

      {/* =========================================
          AREAS OF FOCUS
          ========================================= */}

      <div className="mt-14">
        <div
          data-reveal
          className="reveal mb-7"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />

            <p
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-primary
              "
            >
              What I Work With
            </p>
          </div>

          <h3
            className="
              mt-3
              text-2xl
              font-semibold
              tracking-tight
              sm:text-3xl
            "
          >
            Areas of focus
          </h3>
        </div>

        {/* Focus cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aboutCards.map((card, index) => {
            const Icon = icons[card.icon];

            return (
              <article
                key={card.title}
                data-reveal
                className="
                  reveal
                  surface-card
                  group
                  relative
                  overflow-hidden
                  p-6
                "
              >
                {/* Card number */}
                <span
                  className="
                    absolute
                    right-5
                    top-5
                    text-[10px]
                    font-semibold
                    tracking-[0.15em]
                    text-muted-foreground/40
                  "
                >
                  0{index + 1}
                </span>

                {/* Hover glow */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-12
                    -top-12
                    h-28
                    w-28
                    rounded-full
                    bg-primary/5
                    opacity-0
                    blur-3xl
                    transition-all
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* Icon */}
                <div
                  className="
                    relative
                    grid
                    h-12
                    w-12
                    place-items-center
                    rounded-xl
                    border
                    border-border
                    bg-background/50
                    text-primary
                    transition-all
                    duration-300
                    group-hover:border-primary/40
                    group-hover:bg-primary/10
                    group-hover:shadow-[0_0_25px_-10px_rgba(220,38,38,0.7)]
                  "
                >
                  <Icon className="h-5 w-5" />
                </div>

                {/* Content */}
                <h4
                  className="
                    relative
                    mt-5
                    text-base
                    font-semibold
                    transition-colors
                    duration-300
                    group-hover:text-primary
                  "
                >
                  {card.title}
                </h4>

                <p
                  className="
                    relative
                    mt-2
                    text-sm
                    leading-6
                    text-muted-foreground
                  "
                >
                  {card.description}
                </p>

                {/* Bottom accent */}
                <div
                  className="
                    absolute
                    bottom-0
                    left-6
                    h-px
                    w-0
                    bg-primary
                    transition-all
                    duration-500
                    group-hover:w-12
                  "
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =============================================
   PROFILE ITEM
   ============================================= */

function ProfileItem({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description?: string;
}) {
  return (
    <div>
      <p
        className="
          text-[10px]
          font-semibold
          uppercase
          tracking-[0.15em]
          text-muted-foreground
        "
      >
        {label}
      </p>

      <p className="mt-2 text-sm font-medium leading-6 text-foreground">
        {value}
      </p>

      {description ? (
        <p className="mt-1 text-xs text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}

/* =============================================
   DIVIDER
   ============================================= */

function Divider() {
  return (
    <div className="h-px bg-border/70" />
  );
}