import {
  Briefcase,
  Check,
  ExternalLink,
  GitBranch,
} from "lucide-react";
import { experiences } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";

export function ExperienceTimeline() {
  const ref = useReveal<HTMLElement>(0.1);

  return (
    <section
      id="experience"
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
          BACKGROUND GLOW
          ========================================= */}

      <div
        className="
          pointer-events-none
          absolute
          -right-48
          top-24
          -z-10
          h-96
          w-96
          rounded-full
          bg-primary/6
          blur-[130px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -left-48
          bottom-20
          -z-10
          h-80
          w-80
          rounded-full
          bg-primary/4
          blur-[120px]
        "
      />

      {/* =========================================
          SECTION HEADING
          ========================================= */}

      <SectionHeading
        eyebrow="Career"
        title="Experience"
        description="Hands-on experience building practical applications, working with real-world data, and developing software solutions."
      />

      {/* =========================================
          TIMELINE
          ========================================= */}

      <div className="relative mt-14">
        {/* Main timeline */}
        <div
          aria-hidden="true"
          className="
            absolute
            bottom-0
            left-[10px]
            top-0
            w-px
            bg-gradient-to-b
            from-primary/60
            via-border
            to-transparent
            sm:left-[13px]
          "
        />

        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <article
              key={`${exp.company}-${exp.role}`}
              data-reveal
              className="
                reveal
                relative
                pl-9
                sm:pl-14
              "
            >
              {/* =====================================
                  TIMELINE NODE
                  ===================================== */}

              <div
                className="
                  absolute
                  left-0
                  top-3
                  z-10
                  grid
                  h-5
                  w-5
                  place-items-center
                  rounded-full
                  border-4
                  border-background
                  bg-primary
                  shadow-[0_0_20px_-4px_rgba(220,38,38,0.9)]
                  sm:h-7
                  sm:w-7
                "
              >
                <span
                  className="
                    h-1.5
                    w-1.5
                    rounded-full
                    bg-primary-foreground
                  "
                />
              </div>

              {/* =====================================
                  EXPERIENCE CARD
                  ===================================== */}

              <div
                className="
                  surface-card
                  group
                  relative
                  overflow-hidden
                  p-6
                  sm:p-8
                "
              >
                {/* Top accent */}
                <div
                  className="
                    absolute
                    left-0
                    right-0
                    top-0
                    h-px
                    bg-gradient-to-r
                    from-primary/70
                    via-primary/20
                    to-transparent
                  "
                />

                {/* Hover glow */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-20
                    -top-20
                    h-44
                    w-44
                    rounded-full
                    bg-primary/5
                    opacity-0
                    blur-3xl
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                <div className="relative">
                  {/* =================================
                      HEADER
                      ================================= */}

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
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div
                        className="
                          hidden
                          h-11
                          w-11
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
                          sm:grid
                        "
                      >
                        <Briefcase className="h-5 w-5" />
                      </div>

                      <div>
                        {/* Experience number */}
                        <div className="flex items-center gap-2">
                          <span
                            className="
                              text-[10px]
                              font-bold
                              tracking-[0.18em]
                              text-primary
                            "
                          >
                            0{index + 1}
                          </span>

                          <span className="h-px w-5 bg-primary/40" />

                          <p
                            className="
                              text-[10px]
                              font-semibold
                              uppercase
                              tracking-[0.16em]
                              text-muted-foreground
                            "
                          >
                            Experience
                          </p>
                        </div>

                        <h3
                          className="
                            mt-2
                            text-lg
                            font-semibold
                            tracking-tight
                            transition-colors
                            duration-300
                            group-hover:text-primary
                            sm:text-xl
                          "
                        >
                          {exp.role}
                        </h3>

                        <p className="mt-1 text-sm font-medium text-foreground">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    {/* Period */}
                    <span
                      className="
                        inline-flex
                        w-fit
                        items-center
                        rounded-full
                        border
                        border-border
                        bg-background/60
                        px-3
                        py-1.5
                        text-xs
                        font-medium
                        text-muted-foreground
                      "
                    >
                      {exp.period}
                    </span>
                  </div>

                  {/* =================================
                      DESCRIPTION
                      ================================= */}

                  <p
                    className="
                      mt-6
                      max-w-4xl
                      text-sm
                      leading-7
                      text-muted-foreground
                      sm:text-base
                      sm:leading-8
                    "
                  >
                    {exp.description}
                  </p>

                  {/* =================================
                      HIGHLIGHT METRIC
                      ================================= */}

                  {exp.highlight ? (
                    <div
                      className="
                        mt-6
                        flex
                        w-fit
                        items-center
                        gap-4
                        rounded-2xl
                        border
                        border-primary/25
                        bg-primary/5
                        px-5
                        py-4
                        transition-all
                        duration-300
                        group-hover:border-primary/40
                        group-hover:bg-primary/8
                      "
                    >
                      <div
                        className="
                          grid
                          h-11
                          w-11
                          place-items-center
                          rounded-xl
                          border
                          border-primary/15
                          bg-primary/10
                          text-primary
                        "
                      >
                        <GitBranch className="h-5 w-5" />
                      </div>

                      <div>
                        <p
                          className="
                            text-2xl
                            font-bold
                            tracking-tight
                            text-gradient
                            sm:text-3xl
                          "
                        >
                          {exp.highlight.value}
                        </p>

                        <p className="text-xs text-muted-foreground sm:text-sm">
                          {exp.highlight.caption}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {/* =================================
                      CONTRIBUTIONS HEADER
                      ================================= */}

                  <div className="mt-8 flex items-center gap-3">
                    <p
                      className="
                        text-[10px]
                        font-semibold
                        uppercase
                        tracking-[0.16em]
                        text-muted-foreground
                      "
                    >
                      {"achievementsLabel" in exp &&
                      exp.achievementsLabel
                        ? exp.achievementsLabel
                        : "Key Contributions"}
                    </p>

                    <span className="h-px flex-1 bg-border" />
                  </div>

                  {/* =================================
                      ACHIEVEMENTS
                      ================================= */}

                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {exp.achievements.map((item) => (
                      <li
                        key={item}
                        className="
                          group/item
                          flex
                          items-start
                          gap-3
                          rounded-xl
                          border
                          border-border
                          bg-background/40
                          px-4
                          py-3
                          text-sm
                          leading-6
                          text-muted-foreground
                          transition-all
                          duration-300
                          hover:border-primary/25
                          hover:bg-primary/5
                          hover:text-foreground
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
                            transition-colors
                            duration-300
                            group-hover/item:bg-primary
                            group-hover/item:text-primary-foreground
                          "
                        >
                          <Check className="h-3 w-3" />
                        </span>

                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* =================================
                      TECHNOLOGY TAGS
                      ================================= */}

                  {exp.tags.length > 0 ? (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="
                            rounded-full
                            border
                            border-border
                            bg-accent/40
                            px-3
                            py-1.5
                            text-xs
                            font-medium
                            text-muted-foreground
                            transition-all
                            duration-300
                            hover:border-primary/30
                            hover:bg-primary/5
                            hover:text-primary
                          "
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {/* =================================
                      CRICKETIQ PROJECT CONTEXT
                      ================================= */}

                  {exp.company === "Iktara Technologies" ? (
                    <div
                      className="
                        mt-7
                        flex
                        items-center
                        gap-2
                        border-t
                        border-border
                        pt-5
                        text-xs
                        text-muted-foreground
                      "
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-primary" />

                      <span>
                        Project focus:{" "}
                        <span className="font-semibold text-foreground">
                          CricketIQ Live
                        </span>
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}