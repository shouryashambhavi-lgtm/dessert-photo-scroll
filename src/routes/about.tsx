import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/Sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Baker's Castle, Bhopal" },
      {
        name: "description",
        content: "Learn more about Baker's Castle dessert and cake shop in Arera Colony, Bhopal.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return <About />;
}
