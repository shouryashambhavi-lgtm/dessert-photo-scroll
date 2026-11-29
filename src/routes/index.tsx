import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero, Desserts, Cakes, CustomCakes, About, Contact } from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Baker's Castle — Desserts & Custom Cakes, Bhopal" },
      { name: "description", content: "Cheesecakes, pastries, cakes and custom cake inspirations from Baker's Castle, Arera Colony, Bhopal." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Desserts />
        <Cakes />
        <CustomCakes />
        <About />
        <Contact />
      </main>
    </>
  );
}
