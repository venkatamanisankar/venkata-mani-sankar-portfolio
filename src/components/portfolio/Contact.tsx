import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import { useReveal } from "@/hooks/use-reveal";
import { ContactForm } from "./ContactForm";
import { SectionHeading } from "./SectionHeading";

const items = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    value: profile.githubLabel,
    href: profile.github,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/[^\d+]/g, "")}`,
  },
];

export function Contact() {
  const ref = useReveal<HTMLElement>(0.09);

  return (
    <section
      id="contact"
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
          bottom-0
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
        eyebrow="Contact"
        title="Let's Build Something Useful"
        description="I'm open to software development opportunities, internships, and projects where I can apply my skills and continue learning."
      />

      {/* =========================================
          CONTACT AREA
          ========================================= */}

      <div
        className="
          relative
          mt-12
          grid
          gap-12
          lg:grid-cols-[0.8fr_1.2fr]
          lg:gap-16
        "
      >
        {/* =======================================
            LEFT SIDE
            ======================================= */}

        <div
          data-reveal
          className="
            reveal
            min-w-0
            lg:pt-4
          "
        >
          {/* Intro */}

          <div>
            <div className="flex items-center gap-3">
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
                Get in touch
              </span>
            </div>

            <h3
              className="
                mt-5
                max-w-md
                text-3xl
                font-semibold
                leading-tight
                tracking-[-0.03em]
                sm:text-4xl
              "
            >
              Have an opportunity
              <br />
              or an idea?
            </h3>

            <p
              className="
                mt-5
                max-w-md
                text-sm
                leading-7
                text-muted-foreground
                sm:text-base
                sm:leading-8
              "
            >
              Whether it is a software development
              opportunity, internship, collaboration,
              or project idea, feel free to reach out.
            </p>
          </div>

          {/* =====================================
              CONTACT LINKS
              ===================================== */}

          <div className="mt-9">
            {items.map((item, index) => {
              const Icon = item.icon;
              const external =
                item.href.startsWith("http");

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={
                    external ? "_blank" : undefined
                  }
                  rel={
                    external
                      ? "noreferrer noopener"
                      : undefined
                  }
                  className="
                    group
                    relative
                    flex
                    items-center
                    gap-4
                    border-t
                    border-border
                    py-4
                    transition-colors
                    duration-300
                    hover:bg-primary/[0.025]
                  "
                >
                  {/* Number */}

                  <span
                    className="
                      w-5
                      shrink-0
                      font-mono
                      text-[10px]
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
                      h-9
                      w-9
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
                    <Icon className="h-4 w-4" />
                  </span>

                  {/* Details */}

                  <span className="min-w-0 flex-1">
                    <span
                      className="
                        block
                        text-[10px]
                        font-semibold
                        uppercase
                        tracking-[0.15em]
                        text-muted-foreground
                      "
                    >
                      {item.label}
                    </span>

                    <span
                      className="
                        mt-1
                        block
                        truncate
                        text-sm
                        font-medium
                        text-foreground
                        transition-colors
                        duration-300
                        group-hover:text-primary
                      "
                    >
                      {item.value}
                    </span>
                  </span>

                  {/* Arrow */}

                  <ArrowUpRight
                    className="
                      h-4
                      w-4
                      shrink-0
                      text-muted-foreground/50
                      transition-all
                      duration-300
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                      group-hover:text-primary
                    "
                  />
                </a>
              );
            })}

            <div className="h-px bg-border" />
          </div>

          {/* =====================================
              AVAILABILITY
              ===================================== */}

          <div
            className="
              mt-7
              flex
              items-start
              gap-3
              border-l
              border-primary
              bg-primary/[0.025]
              px-4
              py-3.5
            "
          >
            <span className="relative mt-1 flex h-2.5 w-2.5 shrink-0">
              <span
                className="
                  absolute
                  inline-flex
                  h-full
                  w-full
                  animate-ping
                  rounded-full
                  bg-primary/40
                "
              />

              <span
                className="
                  relative
                  h-2.5
                  w-2.5
                  rounded-full
                  bg-primary
                "
              />
            </span>

            <div>
              <p className="text-xs font-semibold text-foreground">
                Currently available
              </p>

              <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                Open to software development
                opportunities and internships.
              </p>
            </div>
          </div>
        </div>

        {/* =======================================
            RIGHT SIDE — FORM
            ======================================= */}

        <div
          data-reveal
          className="
            reveal
            relative
            min-w-0
          "
        >
          <div
            className="
              relative
              overflow-hidden
              rounded-2xl
              border
              border-border
              bg-card/50
              p-6
              backdrop-blur-sm
              sm:p-8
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

            {/* Background glow */}

            <div
              className="
                pointer-events-none
                absolute
                -bottom-32
                -right-32
                h-72
                w-72
                rounded-full
                bg-primary/5
                blur-[100px]
              "
            />

            <div className="relative">
              {/* Form heading */}

              <div className="flex items-center justify-between">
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
                    Message
                  </p>

                  <h3
                    className="
                      mt-2
                      text-xl
                      font-semibold
                      tracking-tight
                    "
                  >
                    Send me a message
                  </h3>
                </div>

                <div
                  className="
                    hidden
                    h-10
                    w-10
                    place-items-center
                    rounded-xl
                    border
                    border-primary/20
                    bg-primary/5
                    text-primary
                    sm:grid
                  "
                >
                  <Mail className="h-4 w-4" />
                </div>
              </div>

              <p
                className="
                  mt-2
                  max-w-lg
                  text-sm
                  leading-6
                  text-muted-foreground
                "
              >
                Tell me a little about the
                opportunity, project, or idea you'd
                like to discuss.
              </p>

              {/* =================================
                  EXISTING WORKING FORM
                  ================================= */}

              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          BOTTOM LINE
          ========================================= */}

      <div
        data-reveal
        className="
          reveal
          mt-14
          flex
          items-center
          gap-4
        "
      >
        <span
          className="
            text-[10px]
            font-semibold
            uppercase
            tracking-[0.18em]
            text-muted-foreground
          "
        >
          Let's connect
        </span>

        <span className="h-px flex-1 bg-border" />

        <span
          className="
            font-mono
            text-[10px]
            text-primary
          "
        >
          2026
        </span>
      </div>
    </section>
  );
}