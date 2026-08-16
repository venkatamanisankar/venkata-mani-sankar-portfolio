import {
  ArrowUp,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile } from "@/data/portfolio";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border px-5 py-12 sm:px-8">
      {/* Ambient glow */}
      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          left-1/2
          -z-10
          h-56
          w-80
          -translate-x-1/2
          rounded-full
          bg-primary/5
          blur-[100px]
        "
      />

      <div className="mx-auto max-w-7xl">
        {/* Main footer */}
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_0.7fr]">
          {/* Branding */}
          <div>
            <a
              href="#home"
              className="
                inline-flex
                items-center
                gap-3
                text-sm
                font-semibold
                tracking-[0.08em]
                transition-colors
                hover:text-primary
              "
            >
              <span
                className="
                  accent-bar
                  grid
                  h-9
                  w-9
                  place-items-center
                  rounded-xl
                  text-[10px]
                  font-bold
                  text-primary-foreground
                "
              >
                {profile.initials}
              </span>

              <span>{profile.name}</span>
            </a>

            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              Software developer focused on Python, SQL, backend
              development, AI and practical software solutions.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <SocialLink
                href={profile.github}
                label="GitHub"
                icon={<Github className="h-4 w-4" />}
              />

              <SocialLink
                href={profile.linkedin}
                label="LinkedIn"
                icon={<Linkedin className="h-4 w-4" />}
              />

              <SocialLink
                href={`mailto:${profile.email}`}
                label="Email"
                icon={<Mail className="h-4 w-4" />}
              />
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Navigation
            </p>

            <nav className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="
                    text-sm
                    text-muted-foreground
                    transition-colors
                    hover:text-foreground
                  "
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Availability */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Availability
            </p>

            <div
              className="
                mt-4
                flex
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
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
              </span>

              <span className="text-xs font-medium text-muted-foreground">
                Open to opportunities
              </span>
            </div>

            <a
              href="#contact"
              className="
                mt-4
                inline-flex
                text-sm
                font-medium
                text-primary
                transition-transform
                duration-300
                hover:translate-x-1
              "
            >
              Let's connect →
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="
            mt-10
            flex
            flex-col
            gap-4
            border-t
            border-border
            pt-6
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p className="text-xs text-muted-foreground">
            © 2026 {profile.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="
              inline-flex
              w-fit
              items-center
              gap-2
              rounded-lg
              border
              border-border
              px-3
              py-2
              text-xs
              font-medium
              text-muted-foreground
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:border-primary/40
              hover:text-primary
            "
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      aria-label={label}
      className="
        grid
        h-9
        w-9
        place-items-center
        rounded-lg
        border
        border-border
        bg-background/40
        text-muted-foreground
        transition-all
        duration-300
        hover:-translate-y-0.5
        hover:border-primary/50
        hover:bg-primary/5
        hover:text-primary
      "
    >
      {icon}
    </a>
  );
}