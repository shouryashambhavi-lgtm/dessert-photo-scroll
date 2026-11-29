import { createFileRoute } from "@tanstack/react-router";
import { CustomCakes } from "@/components/site/Sections";

export const Route = createFileRoute("/custom-cakes")({
  head: () => ({
    meta: [
      { title: "Custom Cakes & Enquiry — Baker's Castle, Bhopal" },
      {
        name: "description",
        content:
          "Browse custom cake inspirations and submit a celebration cake enquiry at Baker's Castle, Bhopal.",
      },
    ],
  }),
  component: CustomCakesPage,
});

function CustomCakesPage() {
  return <CustomCakes />;
}
