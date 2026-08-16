import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { ExperienceTimeline } from "@/components/portfolio/ExperienceTimeline";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications } from "@/components/portfolio/Certifications";
import { EducationTimeline } from "@/components/portfolio/EducationTimeline";
import { ResumeCTA } from "@/components/portfolio/ResumeCTA";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

const title = "Puvvadi Venkata Mani Sankar — Software Developer";
const description =
  "Portfolio of Puvvadi Venkata Mani Sankar: Python, Flask, SQL and AI projects including CricketIQ Live, a cricket analytics platform with 3.9M+ records.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ExperienceTimeline />
        <Skills />
        <Projects />
        <Certifications />
        <EducationTimeline />
        <ResumeCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
