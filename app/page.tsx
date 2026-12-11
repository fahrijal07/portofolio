import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { profile } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {profile.name}. Dibuat dengan Next.js, TypeScript, dan Framer Motion.
        </p>
      </footer>
    </>
  );
}
