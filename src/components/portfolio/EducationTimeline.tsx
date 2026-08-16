import {
  GraduationCap,
  MapPin,
  Trophy,
  ArrowUpRight,
} from "lucide-react";
import { achievements, education } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";

export function EducationTimeline() {
  const ref = useReveal<HTMLElement>(0.1);

  return (
    <section
      id="education"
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
          h-72
          w-72
          rounded-full
          bg-primary/4
          blur-[120px]
        "
      />

      {/* =========================================
          HEADING
          ========================================= */}

      <SectionHeading
        eyebrow="Background"
        title="Education"
        description="My academic journey in Computer Science and Engineering."
      />

      {/* =========================================
          EDUCATION TIMELINE
          ========================================= */}

      <div className="relative mt-14">
        {/* Timeline line */}

        <div
          aria-hidden="true"
          className="
            absolute
            bottom-0
            left-[5px]
            top-0
            w-px
            bg-border
            sm:left-[7px]
          "
        />

        <div className="space-y-0">
          {education.map((item, index) => (
            <article
              key={item.institution}
              data-reveal
              className="
                reveal
                group
                relative
                border-b
                border-border
                py-8
                pl-8
                transition-colors
                duration-300
                hover:bg-primary/[0.02]
                sm:py-10
                sm:pl-12
              "
            >
              {/* =================================
                  TIMELINE NODE
                  ================================= */}

              <span
                aria-hidden="true"
                className="
                  absolute
                  left-0
                  top-10
                  grid
                  h-3
                  w-3
                  place-items-center
                  rounded-full
                  border
                  border-primary
                  bg-background
                  transition-all
                  duration-300
                  group-hover:scale-125
                  group-hover:bg-primary
                  group-hover:shadow-[0_0_18px_rgba(220,38,38,0.6)]
                  sm:top-12
                "
              >
                <span
                  className="
                    h-1
                    w-1
                    rounded-full
                    bg-primary
                  "
                />
              </span>

              {/* =================================
                  CONTENT
                  ================================= */}

              <div
                className="
                  grid
                  gap-6
                  lg:grid-cols-[140px_minmax(0,1fr)_160px]
                  lg:items-start
                "
              >
                {/* Period */}

                <div>
                  <p
                    className="
                      text-xs
                      font-semibold
                      uppercase
                      tracking-[0.16em]
                      text-primary
                    "
                  >
                    Education{" "}
                    {String(index + 1).padStart(
                      2,
                      "0",
                    )}
                  </p>

                  <p
                    className="
                      mt-2
                      text-sm
                      font-medium
                      text-muted-foreground
                    "
                  >
                    {item.period}
                  </p>
                </div>

                {/* Main information */}

                <div className="min-w-0">
                  <div className="flex items-start gap-4">
                    <div
                      className="
                        hidden
                        h-11
                        w-11
                        shrink-0
                        place-items-center
                        rounded-xl
                        border
                        border-border
                        bg-card/50
                        text-primary
                        transition-all
                        duration-300
                        group-hover:border-primary/30
                        group-hover:bg-primary/10
                        sm:grid
                      "
                    >
                      <GraduationCap className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <h3
                        className="
                          text-lg
                          font-semibold
                          tracking-tight
                          text-foreground
                          transition-colors
                          duration-300
                          group-hover:text-primary
                          sm:text-xl
                        "
                      >
                        {item.institution}
                      </h3>

                      <p
                        className="
                          mt-2
                          text-sm
                          font-medium
                          text-foreground
                        "
                      >
                        {item.degree}
                      </p>

                      <div
                        className="
                          mt-2
                          flex
                          items-center
                          gap-1.5
                          text-sm
                          text-muted-foreground
                        "
                      >
                        <MapPin
                          className="
                            h-3.5
                            w-3.5
                            shrink-0
                            text-primary
                          "
                        />

                        {item.location}
                      </div>
                    </div>
                  </div>

                  {/* Current status */}

                  {"status" in item &&
                  item.status ? (
                    <div
                      className="
                        mt-5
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

                      {item.status}
                    </div>
                  ) : null}
                </div>

                {/* Score */}

                <div
                  className="
                    lg:text-right
                  "
                >
                  <p
                    className="
                      text-[10px]
                      font-semibold
                      uppercase
                      tracking-[0.16em]
                      text-muted-foreground
                    "
                  >
                    Score
                  </p>

                  <p
                    className="
                      mt-1
                      text-2xl
                      font-bold
                      tracking-tight
                      text-primary
                    "
                  >
                    {item.score}
                  </p>
                </div>
              </div>

              {/* Hover arrow */}

              <ArrowUpRight
                className="
                  absolute
                  bottom-8
                  right-2
                  h-4
                  w-4
                  text-muted-foreground/30
                  transition-all
                  duration-300
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                  group-hover:text-primary
                  sm:right-4
                "
              />
            </article>
          ))}
        </div>
      </div>

      {/* =========================================
          ACHIEVEMENTS
          ========================================= */}

      <div className="mt-16">
        {/* Heading */}

        <div
          data-reveal
          className="
            reveal
            flex
            items-center
            gap-4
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
              Highlights
            </p>

            <h3
              className="
                mt-1.5
                text-xl
                font-semibold
                tracking-tight
              "
            >
              Achievements
            </h3>
          </div>

          <span className="h-px flex-1 bg-border" />
        </div>

        {/* Achievement list */}

        <div className="mt-6">
          {achievements.map(
            (item, index) => (
              <div
                key={item}
                data-reveal
                className="
                  reveal
                  group
                  relative
                  flex
                  items-start
                  gap-4
                  border-t
                  border-border
                  py-5
                  transition-colors
                  duration-300
                  hover:bg-primary/[0.02]
                "
              >
                {/* Number */}

                <span
                  className="
                    shrink-0
                    pt-0.5
                    font-mono
                    text-xs
                    text-primary
                  "
                >
                  {String(index + 1).padStart(
                    2,
                    "0",
                  )}
                </span>

                {/* Icon */}

                <span
                  className="
                    grid
                    h-8
                    w-8
                    shrink-0
                    place-items-center
                    rounded-lg
                    border
                    border-border
                    bg-card/40
                    text-primary
                    transition-all
                    duration-300
                    group-hover:border-primary/30
                    group-hover:bg-primary/10
                  "
                >
                  <Trophy className="h-4 w-4" />
                </span>

                {/* Text */}

                <p
                  className="
                    flex-1
                    pt-1
                    text-sm
                    leading-6
                    text-muted-foreground
                    transition-colors
                    duration-300
                    group-hover:text-foreground
                  "
                >
                  {item}
                </p>

                {/* Arrow */}

                <ArrowUpRight
                  className="
                    mt-1
                    h-4
                    w-4
                    shrink-0
                    text-muted-foreground/30
                    transition-all
                    duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                    group-hover:text-primary
                  "
                />
              </div>
            ),
          )}

          <div className="h-px bg-border" />
        </div>
      </div>
    </section>
  );
}