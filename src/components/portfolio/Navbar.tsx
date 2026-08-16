import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true },
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll,
      );
    };
  }, []);

  return (
    <header
      className={cn(
        `
          fixed
          inset-x-0
          top-0
          z-50
          transition-all
          duration-300
        `,
        scrolled
          ? `
              border-b
              border-border/80
              bg-background/90
              shadow-[0_10px_40px_rgba(0,0,0,0.35)]
              backdrop-blur-xl
            `
          : `
              bg-transparent
            `,
      )}
    >
      <nav
        aria-label="Main navigation"
        className="
          mx-auto
          flex
          h-[72px]
          max-w-7xl
          items-center
          justify-between
          px-5
          sm:px-8
          lg:px-10
        "
      >
        {/* =========================================
            LOGO
            ========================================= */}

        <a
          href="#home"
          className="
            group
            flex
            items-center
            gap-3
          "
          onClick={() => setOpen(false)}
        >
          {/* Initials */}

          <span
            className="
              relative
              grid
              h-9
              w-9
              place-items-center
              overflow-hidden
              rounded-lg
              border
              border-primary/30
              bg-primary
              text-xs
              font-bold
              tracking-wide
              text-primary-foreground
              shadow-[0_0_25px_-8px_rgba(220,38,38,0.8)]
              transition-all
              duration-300
              group-hover:scale-105
              group-hover:shadow-[0_0_30px_-6px_rgba(220,38,38,0.9)]
            "
          >
            {profile.initials}
          </span>

          {/* Name */}

          <div className="hidden sm:block">
            <p
              className="
                text-sm
                font-semibold
                tracking-wide
                text-foreground
                transition-colors
                duration-300
                group-hover:text-primary
              "
            >
              {profile.shortName}
            </p>

            <p
              className="
                mt-0.5
                text-[9px]
                font-medium
                tracking-[0.2em]
                text-muted-foreground
              "
            >
              SOFTWARE DEVELOPER
            </p>
          </div>
        </a>

        {/* =========================================
            DESKTOP NAVIGATION
            ========================================= */}

        <div
          className="
            hidden
            items-center
            gap-1
            lg:flex
          "
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="
                group
                relative
                rounded-lg
                px-3.5
                py-2.5
                text-sm
                font-medium
                text-muted-foreground
                transition-colors
                duration-200
                hover:text-foreground
              "
            >
              {link.label}

              {/* Crimson underline */}

              <span
                className="
                  absolute
                  bottom-1
                  left-1/2
                  h-px
                  w-0
                  -translate-x-1/2
                  bg-primary
                  shadow-[0_0_8px_rgba(220,38,38,0.7)]
                  transition-all
                  duration-300
                  group-hover:w-5
                "
              />
            </a>
          ))}

          {/* =====================================
              CONTACT BUTTON
              ===================================== */}

          <a
            href="#contact"
            className="
              group
              ml-4
              inline-flex
              items-center
              gap-2
              rounded-lg
              border
              border-primary/30
              bg-primary/5
              px-4
              py-2.5
              text-sm
              font-semibold
              text-foreground
              transition-all
              duration-300
              hover:border-primary/50
              hover:bg-primary
              hover:text-primary-foreground
              hover:shadow-[0_0_25px_-8px_rgba(220,38,38,0.8)]
            "
          >
            Let's Connect

            <ArrowUpRight
              className="
                h-3.5
                w-3.5
                transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </a>
        </div>

        {/* =========================================
            MOBILE MENU BUTTON
            ========================================= */}

        <button
          type="button"
          aria-label={
            open
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={open}
          onClick={() =>
            setOpen((value) => !value)
          }
          className="
            grid
            h-10
            w-10
            place-items-center
            rounded-lg
            border
            border-border
            bg-card/50
            text-foreground
            backdrop-blur-sm
            transition-all
            duration-200
            hover:border-primary/40
            hover:bg-primary/5
            hover:text-primary
            lg:hidden
          "
        >
          {open ? (
            <X className="h-[18px] w-[18px]" />
          ) : (
            <Menu className="h-[18px] w-[18px]" />
          )}
        </button>
      </nav>

      {/* =========================================
          MOBILE NAVIGATION
          ========================================= */}

      <div
        className={cn(
          `
            overflow-hidden
            border-t
            border-border/70
            bg-background/95
            backdrop-blur-xl
            transition-all
            duration-300
            lg:hidden
          `,
          open
            ? `
                max-h-[500px]
                opacity-100
              `
            : `
                pointer-events-none
                max-h-0
                opacity-0
              `,
        )}
      >
        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            px-5
            py-4
            sm:px-8
          "
        >
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="
                group
                flex
                items-center
                gap-3
                rounded-lg
                px-3
                py-3.5
                text-sm
                font-medium
                text-muted-foreground
                transition-all
                duration-200
                hover:bg-primary/5
                hover:text-primary
              "
            >
              <span
                className="
                  font-mono
                  text-[10px]
                  text-primary/60
                  transition-colors
                  group-hover:text-primary
                "
              >
                {String(index + 1).padStart(
                  2,
                  "0",
                )}
              </span>

              {link.label}
            </a>
          ))}

          {/* Mobile Contact */}

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="
              mt-2
              flex
              items-center
              justify-center
              gap-2
              rounded-lg
              bg-primary
              px-4
              py-3
              text-sm
              font-semibold
              text-primary-foreground
              shadow-[0_0_30px_-10px_rgba(220,38,38,0.8)]
              transition-all
              duration-300
              hover:bg-primary/90
            "
          >
            Let's Connect

            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}