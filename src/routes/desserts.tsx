import { createFileRoute } from "@tanstack/react-router";
import { Desserts } from "@/components/site/Sections";

export const Route = createFileRoute("/desserts")({
  head: () => ({
    meta: [
      { title: "Desserts — Baker's Castle, Bhopal" },
      {
        name: "description",
        content:
          "Browse cheesecakes, pastries, pies, cinnamon rolls, brownies and tiramisu from Baker's Castle, Bhopal.",
      },
    ],
  }),
  component: DessertsPage,
});

function DessertsPage() {
  return <Desserts />;
}
