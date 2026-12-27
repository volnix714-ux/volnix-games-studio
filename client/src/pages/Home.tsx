import { Navbar } from "@/components/site/Navbar";
import { About, Contact, Footer, Games, Hero, Services } from "@/components/site/Sections";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0812] font-body text-white antialiased selection:bg-blue-500/40">
      {/* subtle grid texture */}
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(139,92,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <Navbar />
      <main className="relative">
        <Hero />
        <Games />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
