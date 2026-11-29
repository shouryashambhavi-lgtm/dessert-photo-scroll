import { useEffect } from "react";

// Inside your App() function, right before the return statement:
useEffect(() => {
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }
  window.scrollTo(0, 0);
}, []);
import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { validateEnquiry } from "@/lib/enquiry";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(["/", "/desserts", "/cakes", "/custom-cakes", "/about", "/contact"])(
    "matches a page for %s instead of falling back to not found",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

      const matches = router.matchRoutes(path);

      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    },
  );
});

describe("Enquiry validation", () => {
  it("accepts today's local date and valid inputs", () => {
    const errors = validateEnquiry(
      {
        name: "Aarav",
        email: "aarav@example.com",
        phone: "+91 98765 43210",
        occasion: "Birthday",
        date: "2026-11-29",
        design: "Two-tier chocolate ganache cake with gold leaf",
      },
      "2026-11-29",
    );

    expect(errors).toEqual({});
  });

  it("rejects past dates and non-numeric phone placeholders", () => {
    const errors = validateEnquiry(
      {
        name: "Aarav",
        email: "aarav@example.com",
        phone: "1------",
        occasion: "Birthday",
        date: "2026-11-28",
        design: "Two-tier chocolate ganache cake",
      },
      "2026-11-29",
    );

    expect(errors.phone).toBeDefined();
    expect(errors.date).toBeDefined();
  });
});
