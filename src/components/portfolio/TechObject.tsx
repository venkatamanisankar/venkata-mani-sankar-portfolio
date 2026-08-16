import { useEffect, useRef } from "react";
import {
  Code2,
  Database,
  Brain,
  Server,
  GitBranch,
  BarChart3,
  Sparkles,
} from "lucide-react";

export function TechObject() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;

    if (!scene) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;

    const handlePointerMove = (event: PointerEvent) => {
      targetX =
        (event.clientX / window.innerWidth - 0.5) * 3;

      targetY =
        (event.clientY / window.innerHeight - 0.5) * -2;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      scene.style.transform = `
        perspective(1200px)
        rotateY(${currentX}deg)
        rotateX(${currentY}deg)
      `;

      frame = requestAnimationFrame(animate);
    };

    window.addEventListener(
      "pointermove",
      handlePointerMove,
      { passive: true },
    );

    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener(
        "pointermove",
        handlePointerMove,
      );

      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="
        relative
        mx-auto
        w-full
        max-w-[38rem]
        py-4
        sm:py-8
      "
    >
      {/* Ambient glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-80
          w-80
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-primary/10
          blur-[120px]
        "
      />

      <div
        ref={sceneRef}
        className="
          relative
          z-10
          transition-transform
          duration-300
        "
      >
        {/* Bento grid */}
        <div
          className="
            grid
            grid-cols-2
            gap-3
            sm:gap-4
          "
        >
          {/* Main profile card */}
          <BentoCard
            className="
              col-span-2
              min-h-[180px]
              sm:min-h-[205px]
            "
          >
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute h-full w-full animate-ping rounded-full bg-primary/50" />
                      <span className="relative h-2.5 w-2.5 rounded-full bg-primary" />
                    </span>

                    <span className="text-[10px] font-semibold tracking-[0.2em] text-primary uppercase">
                      Available for opportunities
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Software Developer
                  </h3>

                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Building intelligent software with Python,
                    AI, backend systems and databases.
                  </p>
                </div>

                <div
                  className="
                    hidden
                    h-12
                    w-12
                    shrink-0
                    place-items-center
                    rounded-2xl
                    border
                    border-primary/20
                    bg-primary/10
                    text-primary
                    sm:grid
                  "
                >
                  <Code2 className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <MiniTag>Python</MiniTag>
                <MiniTag>SQL</MiniTag>
                <MiniTag>AI / ML</MiniTag>
                <MiniTag>Backend</MiniTag>
              </div>
            </div>
          </BentoCard>

          {/* Python */}
          <SkillCard
            icon={Code2}
            title="Python"
            value="90%"
            progress="90%"
          />

          {/* SQL */}
          <SkillCard
            icon={Database}
            title="SQL"
            value="85%"
            progress="85%"
          />

          {/* AI */}
          <SkillCard
            icon={Brain}
            title="AI / ML"
            value="75%"
            progress="75%"
          />

          {/* Backend */}
          <SkillCard
            icon={Server}
            title="Backend"
            value="80%"
            progress="80%"
          />

          {/* CricketIQ metric */}
          <BentoCard className="col-span-2 sm:col-span-1">
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <BarChart3 className="h-5 w-5 text-primary" />

                <span className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                  CricketIQ
                </span>
              </div>

              <div className="mt-6">
                <p className="text-3xl font-bold tracking-tight text-gradient">
                  3.9M+
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Ball-by-ball records handled
                </p>
              </div>
            </div>
          </BentoCard>

          {/* Projects */}
          <BentoCard className="col-span-2 sm:col-span-1">
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <GitBranch className="h-5 w-5 text-secondary" />

                <span className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                  Projects
                </span>
              </div>

              <div className="mt-6">
                <p className="text-3xl font-bold tracking-tight">
                  03
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Full-stack applications
                </p>
              </div>
            </div>
          </BentoCard>

          {/* Bottom status */}
          <BentoCard className="col-span-2">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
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
                  "
                >
                  <Sparkles className="h-4 w-4" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-medium">
                    Building & learning every day
                  </p>

                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    Python • SQL • AI • Backend
                  </p>
                </div>
              </div>

              <span className="hidden shrink-0 rounded-full border border-border bg-background/50 px-3 py-1.5 text-[10px] text-muted-foreground sm:block">
                2026
              </span>
            </div>
          </BentoCard>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- */
/* Bento card                       */
/* -------------------------------- */

function BentoCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-border
        bg-card/70
        p-5
        shadow-[0_20px_60px_rgba(0,0,0,0.2)]
        backdrop-blur-xl
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-primary/30
        hover:bg-card/90
        hover:shadow-[0_25px_70px_rgba(0,0,0,0.3)]
        ${className}
      `}
    >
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
          bg-primary/10
          opacity-0
          blur-3xl
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
}

/* -------------------------------- */
/* Skill card                       */
/* -------------------------------- */

function SkillCard({
  icon: Icon,
  title,
  value,
  progress,
}: {
  icon: React.ElementType;
  title: string;
  value: string;
  progress: string;
}) {
  return (
    <BentoCard className="min-h-[145px]">
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <div
            className="
              grid
              h-9
              w-9
              place-items-center
              rounded-xl
              border
              border-border
              bg-background/50
              text-primary
              transition-colors
              duration-300
              group-hover:border-primary/30
              group-hover:bg-primary/5
            "
          >
            <Icon className="h-4 w-4" />
          </div>

          <span className="text-xs font-semibold text-muted-foreground">
            {value}
          </span>
        </div>

        <div>
          <p className="text-sm font-semibold">
            {title}
          </p>

          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-border">
            <div
              className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-primary
                to-secondary
                transition-all
                duration-700
                group-hover:brightness-125
              "
              style={{ width: progress }}
            />
          </div>
        </div>
      </div>
    </BentoCard>
  );
}

/* -------------------------------- */
/* Small technology tag             */
/* -------------------------------- */

function MiniTag({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span
      className="
        rounded-full
        border
        border-border
        bg-background/50
        px-3
        py-1.5
        text-[11px]
        font-medium
        text-muted-foreground
        transition-colors
        duration-300
        hover:border-primary/40
        hover:text-primary
      "
    >
      {children}
    </span>
  );
}