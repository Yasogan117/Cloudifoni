import { TopBar } from "@/components/site/topbar";
import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { TechMarquee } from "@/components/site/tech-marquee";
import { About } from "@/components/site/about";
import { Services } from "@/components/site/services";
import { Students } from "@/components/site/students";
import { RecoveryLab } from "@/components/site/recovery-lab";
import { Projects } from "@/components/site/projects";
import { Process } from "@/components/site/process";
import { Team } from "@/components/site/team";
import { Testimonials } from "@/components/site/testimonials";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { AdminSheet } from "@/components/site/admin-sheet";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TechMarquee />
        <About />
        <Services />
        <Students />
        <RecoveryLab />
        <Projects />
        <Process />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <AdminSheet />
    </div>
  );
}
