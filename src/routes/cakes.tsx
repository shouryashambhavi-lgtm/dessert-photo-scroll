import { createFileRoute } from "@tanstack/react-router";
import { Cakes } from "@/components/site/Sections";

export const Route = createFileRoute("/cakes")({
  head: () => ({
    meta: [
      { title: "Cakes — Baker's Castle, Bhopal" },
      {
        name: "description",
        content:
          "Explore ready-to-order celebration cakes including eggless chocolate and pineapple cakes from Baker's Castle, Bhopal.",
      },
    ],
  }),
  component: CakesPage,
});

function CakesPage() {
  return <Cakes />;
}
