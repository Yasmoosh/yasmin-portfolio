import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { BeesPage } from "../pages/Bees";

export const Route = createFileRoute("/bees")({
  head: () => pageHead("/bees", "en"),
  component: () => <BeesPage lang="en" />,
});
