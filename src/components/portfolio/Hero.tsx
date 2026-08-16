import { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Sparkles,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import { TechObject } from "./TechObject";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const items = Array.from(
      root.querySelectorAll<HTMLElement>("[data-hero-item]"),
    );

    if (items.length === 0) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      items.forEach((element) => {
        element.style.opacity = "1";
        element.style.transform = "none";
      });

      return;
    }

    let context: { revert: () => void } | undefined;
    let cancelled = false;

    void import("gsap").then(({ gsap }) => {
      if (cancelled) return;

      context = gsap.context(() => {
        gsap.fromTo(
          items,
          {
            opacity: 0,
            y: 24,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.08,
            delay: 0.12,
          },
        );
      }, root);
    });

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={rootRef}
      className="
        relative
        isolate
        min-h-[calc(100vh-72px)]
        overflow-hidden
        px-5
        pb-16
        pt-28
        sm:px-8
        sm:pb-20
        sm:pt-32
        lg:px-10
        lg:pb-20
        lg:pt-28
      "
    >
      {/* =========================================
          BACKGROUND
          ========================================= */}

      <div
        className="
          pointer-events-none
          absolute
          -left-56
          top-0
          -z-10
          h-[32rem]
          w-[32rem]
          rounded-full
          bg-primary/[0.07]
          blur-[150px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-56
          top-20
          -z-10
          h-[34rem]
          w-[34rem]
          rounded-full
          bg-primary/[0.055]
          blur-[160px]
        "
      />

      {/* Subtle grid */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          -z-20
          opacity-[0.018]
          [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)]
          [background-size:72px_72px]
        "
      />

      {/* =========================================
          HERO CONTENT
          ========================================= */}

      <div
        className="
          relative
          mx-auto
          grid
          w-full
          max-w-7xl
          items-center
          gap-14
          lg:grid-cols-[1fr_0.9fr]
          lg:gap-10
        "
      >
        {/* =======================================
            LEFT SIDE
            ======================================= */}

        <div className="relative max-w-3xl">
          {/* Availability */}

          <div
            data-hero-item
            className="
              reveal
              inline-flex
              items-center
              gap-2.5
              rounded-full
              border
              border-primary/25
              bg-primary/[0.04]
              px-3.5
              py-2
              text-[10px]
              font-semibold
              tracking-[0.18em]
              text-primary
              shadow-[0_0_30px_-15px_rgba(220,38,38,0.6)]
              sm:text-[11px]
            "
          >
            <span className="relative flex h-2 w-2">
              <span
                className="
                  absolute
                  inline-flex
                  h-full
                  w-full
                  animate-ping
                  rounded-full
                  bg-primary/50
                "
              />

              <span className="relative h-2 w-2 rounded-full bg-primary" />
            </span>

            AVAILABLE FOR OPPORTUNITIES
          </div>

          {/* Name */}

          <div
            data-hero-item
            className="reveal mt-7"
          >
            <p
              className="
                text-sm
                font-medium
                tracking-wide
                text-muted-foreground
              "
            >
              Hi, I&apos;m
            </p>

            <h1
              className="
                mt-2
                text-4xl
                font-bold
                leading-[0.98]
                tracking-[-0.045em]
                text-foreground
                sm:text-6xl
                lg:text-[4.7rem]
              "
            >
              Venkata Mani
              <br />

              <span className="text-gradient">
                Sankar.
              </span>
            </h1>
          </div>

          {/* Role */}

          <div
            data-hero-item
            className="
              reveal
              mt-6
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
                shadow-[0_0_10px_rgba(220,38,38,0.7)]
              "
            />

            <p
              className="
                text-xs
                font-semibold
                uppercase
                tracking-[0.14em]
                text-muted-foreground
                sm:text-sm
              "
            >
              Software Developer
            </p>
          </div>

          {/* Main statement */}

          <h2
            data-hero-item
            className="
              reveal
              mt-7
              max-w-2xl
              text-2xl
              font-semibold
              leading-tight
              tracking-[-0.025em]
              text-foreground
              sm:text-3xl
              lg:text-[2.65rem]
            "
          >
            Building{" "}
            <span className="text-gradient">
              intelligent software
            </span>{" "}
            that solves real problems.
          </h2>

          {/* Summary */}

          <p
            data-hero-item
            className="
              reveal
              mt-6
              max-w-2xl
              text-sm
              leading-7
              text-muted-foreground
              sm:text-base
              sm:leading-8
            "
          >
            {profile.summary}
          </p>

          {/* =====================================
              BUTTONS
              ===================================== */}

          <div
            data-hero-item
            className="
              reveal
              mt-8
              flex
              flex-wrap
              items-center
              gap-3
            "
          >
            <a
              href="#projects"
              className="
                group
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-primary
                px-5
                py-3
                text-sm
                font-semibold
                text-primary-foreground
                shadow-[0_0_35px_-10px_rgba(220,38,38,0.65)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-primary/90
                hover:shadow-[0_0_45px_-8px_rgba(220,38,38,0.85)]
              "
            >
              Explore My Work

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

            <a
              href={profile.resumePath}
              download
              className="
                group
                inline-flex
                items-center
                gap-2
                rounded-xl
                border
                border-border
                bg-card/40
                px-5
                py-3
                text-sm
                font-semibold
                text-foreground
                backdrop-blur-md
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-primary/50
                hover:bg-primary/[0.04]
                hover:text-primary
              "
            >
              <Download
                className="
                  h-4
                  w-4
                  transition-transform
                  duration-300
                  group-hover:-translate-y-0.5
                "
              />

              Download Resume
            </a>
          </div>

          {/* =====================================
              SOCIALS
              ===================================== */}

          <div
            data-hero-item
            className="
              reveal
              mt-8
              flex
              flex-wrap
              items-center
              gap-3
            "
          >
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="
                grid
                h-10
                w-10
                place-items-center
                rounded-xl
                border
                border-border
                bg-card/30
                text-muted-foreground
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-primary/50
                hover:bg-primary/[0.05]
                hover:text-primary
              "
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="
                grid
                h-10
                w-10
                place-items-center
                rounded-xl
                border
                border-border
                bg-card/30
                text-muted-foreground
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-primary/50
                hover:bg-primary/[0.05]
                hover:text-primary
              "
            >
              <Github className="h-4 w-4" />
            </a>

            <span className="mx-1 hidden h-px w-8 bg-border sm:block" />

            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-primary" />

              <span className="text-xs text-muted-foreground">
                Python • SQL • AI • Backend
              </span>
            </div>
          </div>

          {/* =====================================
              QUICK STATS
              ===================================== */}

          <div
            data-hero-item
            className="
              reveal
              mt-10
              grid
              max-w-xl
              grid-cols-3
              border-y
              border-border/70
              py-5
            "
          >
            <div className="border-r border-border/70 pr-4">
              <p className="text-lg font-bold text-foreground">
                03
              </p>

              <p
                className="
                  mt-1
                  text-[10px]
                  uppercase
                  tracking-[0.12em]
                  text-muted-foreground
                "
              >
                Projects
              </p>
            </div>

            <div className="border-r border-border/70 px-4">
              <p className="text-lg font-bold text-foreground">
                10+
              </p>

              <p
                className="
                  mt-1
                  text-[10px]
                  uppercase
                  tracking-[0.12em]
                  text-muted-foreground
                "
              >
                Technologies
              </p>
            </div>

            <div className="pl-4">
              <p className="text-lg font-bold text-primary">
                AI
              </p>

              <p
                className="
                  mt-1
                  text-[10px]
                  uppercase
                  tracking-[0.12em]
                  text-muted-foreground
                "
              >
                Focus
              </p>
            </div>
          </div>
        </div>

        {/* =======================================
            RIGHT SIDE
            ======================================= */}

        <div
          data-hero-item
          className="
            reveal
            relative
            flex
            min-h-[25rem]
            items-center
            justify-center
            lg:min-h-[35rem]
          "
        >
          <TechObject />
        </div>
      </div>

      {/* =========================================
          SCROLL INDICATOR
          ========================================= */}

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="
          absolute
          bottom-6
          left-1/2
          hidden
          -translate-x-1/2
          flex-col
          items-center
          gap-2
          text-muted-foreground
          transition-colors
          duration-300
          hover:text-primary
          sm:flex
        "
      >
        <span
          className="
            text-[9px]
            font-medium
            uppercase
            tracking-[0.25em]
          "
        >
          Scroll
        </span>

        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}