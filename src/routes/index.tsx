import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import { Capabilities } from "@/components/Capabilities";
import { Methodology } from "@/components/Methodology";
import { Strategy } from "@/components/Strategy";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Synapse Global Services — Command the Global Boardroom" },
      {
        name: "description",
        content:
          "Executive placement and coaching accelerator for CTOs and technical leaders ascending to global C-suite roles.",
      },
      { property: "og:title", content: "Synapse Global Services" },
      {
        property: "og:description",
        content:
          "Move beyond technical expertise. Command the global boardroom.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Philosophy />
      <Capabilities />
      <Methodology />
      <Strategy />
      <Footer />
    </main>
  );
}
