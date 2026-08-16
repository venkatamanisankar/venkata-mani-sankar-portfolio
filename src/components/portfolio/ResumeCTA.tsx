import {
  ArrowRight,
  Download,
  FileText,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

export function ResumeCTA() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="
        relative
        mx-auto
        max-w-7xl
        overflow-hidden
        px-5
        py-16
        sm:px-8
        lg:py-20
      "
    >
      {/* =========================================
          BACKGROUND
          ========================================= */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          -z-10
          h-72
          w-72
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-primary/5
          blur-[120px]
        "
      />

      {/* =========================================
          CTA
          ========================================= */}

      <div
        data-reveal
        className="
          reveal
          group
          relative
          overflow-hidden
          rounded-3xl
          border
          border-border
          bg-card/50
          backdrop-blur-sm
          transition-all
          duration-500
          hover:border-primary/30
          hover:shadow-[0_30px_100px_-35px_rgba(220,38,38,0.4)]
        "
      >
        {/* Crimson top line */}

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
          "
        />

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

        {/* Background glow */}

        <div
          className="
            pointer-events-none
            absolute
            -right-32
            -top-32
            h-72
            w-72
            rounded-full
            bg-primary/5
            blur-[100px]
            transition-opacity
            duration-500
            group-hover:bg-primary/10
          "
        />

        <div
          className="
            relative
            grid
            gap-10
            p-8
            sm:p-10
            lg:grid-cols-[1fr_auto]
            lg:items-center
            lg:p-14
          "
        >
          {/* =====================================
              CONTENT
              ===================================== */}

          <div>
            {/* Label */}

            <div
              className="
                flex
                items-center
                gap-3
              "
            >
              <span
                className="
                  h-px
                  w-8
                  bg-primary
                "
              />

              <span
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.2em]
                  text-primary
                "
              >
                Resume
              </span>
            </div>

            {/* Heading */}

            <h2
              className="
                mt-5
                max-w-2xl
                text-3xl
                font-semibold
                leading-tight
                tracking-[-0.03em]
                text-foreground
                sm:text-4xl
                lg:text-5xl
              "
            >
              Want to know more about{" "}
              <span className="text-primary">
                my work?
              </span>
            </h2>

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
              Explore my projects, technical
              background and experience in more
              detail through my resume.
            </p>

            {/* Focus tags */}

            <div
              className="
                mt-6
                flex
                flex-wrap
                gap-2
              "
            >
              {[
                "Python",
                "SQL",
                "Backend",
                "AI / ML",
              ].map((item) => (
                <span
                  key={item}
                  className="
                    rounded-full
                    border
                    border-border
                    bg-background/40
                    px-3
                    py-1.5
                    text-xs
                    font-medium
                    text-muted-foreground
                    transition-colors
                    duration-300
                    group-hover:border-primary/20
                  "
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* =====================================
              RESUME ACTION
              ===================================== */}

          <div
            className="
              flex
              flex-col
              gap-3
              sm:flex-row
              lg:flex-col
            "
          >
            {/* Resume document marker */}

            <div
              className="
                mx-auto
                mb-2
                hidden
                h-14
                w-14
                place-items-center
                rounded-2xl
                border
                border-primary/20
                bg-primary/5
                text-primary
                lg:grid
              "
            >
              <FileText className="h-6 w-6" />
            </div>

            {/* Download */}

            <a
              href="/assets/resume/Sankar_Resume.pdf"
              download="Sankar_Resume.pdf"
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-primary
                px-6
                py-3.5
                text-sm
                font-semibold
                text-primary-foreground
                shadow-[0_0_30px_-10px_rgba(220,38,38,0.8)]
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:bg-primary/90
                hover:shadow-[0_0_40px_-8px_rgba(220,38,38,0.9)]
              "
            >
              <Download className="h-4 w-4" />

              Download Resume
            </a>

            {/* Contact */}

            <a
              href="#contact"
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-border
                bg-background/40
                px-6
                py-3.5
                text-sm
                font-semibold
                text-foreground
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:border-primary/40
                hover:bg-primary/5
                hover:text-primary
              "
            >
              Get In Touch

              <ArrowRight
                className="
                  h-4
                  w-4
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}