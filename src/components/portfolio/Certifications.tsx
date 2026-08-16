import {
  Award,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { certifications } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  const ref = useReveal<HTMLElement>(0.07);

  return (
    <section
      id="certifications"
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
          -right-48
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
          -left-48
          bottom-10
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
        eyebrow="Learning"
        title="Certifications"
        description="Credentials earned through continuous learning and hands-on technical development."
      />

      {/* =========================================
          CERTIFICATION LIST
          ========================================= */}

      <div className="mt-12">
        {certifications.map((cert, index) => (
          <article
            key={cert.name}
            data-reveal
            className="
              reveal
              group
              relative
              border-t
              border-border
              py-7
              transition-all
              duration-300
              last:border-b
              hover:bg-primary/[0.025]
              sm:py-8
            "
          >
            {/* Crimson hover line */}

            <div
              className="
                absolute
                bottom-0
                left-0
                top-0
                w-0
                bg-primary
                transition-all
                duration-300
                group-hover:w-0.5
              "
            />

            <div
              className="
                grid
                gap-6
                sm:grid-cols-[70px_minmax(0,1fr)_auto]
                sm:items-center
              "
            >
              {/* =================================
                  NUMBER / ICON
                  ================================= */}

              <div className="flex items-center gap-4 sm:block">
                <span
                  className="
                    text-xs
                    font-semibold
                    tracking-[0.18em]
                    text-primary
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div
                  className="
                    grid
                    h-10
                    w-10
                    place-items-center
                    rounded-xl
                    border
                    border-border
                    bg-card/50
                    text-primary
                    transition-all
                    duration-300
                    group-hover:border-primary/35
                    group-hover:bg-primary/10
                  "
                >
                  <Award className="h-4 w-4" />
                </div>
              </div>

              {/* =================================
                  CERTIFICATE INFORMATION
                  ================================= */}

              <div className="min-w-0">
                <div
                  className="
                    flex
                    flex-wrap
                    items-center
                    gap-2
                  "
                >
                  <span
                    className="
                      text-[10px]
                      font-semibold
                      uppercase
                      tracking-[0.16em]
                      text-primary
                    "
                  >
                    Certification
                  </span>

                  <span className="h-1 w-1 rounded-full bg-border" />

                  <span
                    className="
                      text-xs
                      text-muted-foreground
                    "
                  >
                    {cert.year}
                  </span>
                </div>

                <h3
                  className="
                    mt-2
                    text-base
                    font-semibold
                    leading-6
                    tracking-tight
                    text-foreground
                    transition-colors
                    duration-300
                    group-hover:text-primary
                    sm:text-lg
                  "
                >
                  {cert.name}
                </h3>

                <p
                  className="
                    mt-1.5
                    text-sm
                    text-muted-foreground
                  "
                >
                  {cert.issuer}
                </p>
              </div>

              {/* =================================
                  STATUS / ACTION
                  ================================= */}

              <div
                className="
                  flex
                  items-center
                  justify-between
                  gap-4
                  sm:justify-end
                "
              >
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
                  <CheckCircle2 className="h-3.5 w-3.5" />

                  Completed
                </span>

                <ArrowUpRight
                  className="
                    h-4
                    w-4
                    text-muted-foreground
                    transition-all
                    duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                    group-hover:text-primary
                  "
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* =========================================
          LEARNING FOOTER
          ========================================= */}

      <div
        data-reveal
        className="
          reveal
          mt-7
          flex
          flex-col
          gap-4
          rounded-xl
          border
          border-primary/15
          bg-primary/[0.025]
          p-5
          sm:flex-row
          sm:items-center
          sm:justify-between
          sm:p-6
        "
      >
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
            Continuous Learning
          </p>

          <p
            className="
              mt-1.5
              text-sm
              text-muted-foreground
            "
          >
            Building knowledge through courses,
            certifications and practical projects.
          </p>
        </div>

        <div
          className="
            flex
            items-center
            gap-2
            text-xs
            font-medium
            text-muted-foreground
          "
        >
          <span
            className="
              h-1.5
              w-1.5
              rounded-full
              bg-primary
              shadow-[0_0_8px_rgba(220,38,38,0.7)]
            "
          />

          Always learning
        </div>
      </div>
    </section>
  );
}