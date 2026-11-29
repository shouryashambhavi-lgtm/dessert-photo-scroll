import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Sections";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Baker's Castle, Bhopal" },
      {
        name: "description",
        content:
          "Find Baker's Castle in Arera Colony, Bhopal and connect with @bakerscastle_ on Instagram.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return <Contact />;
}
