import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { BeesPage } from "../pages/Bees";

export const Route = createFileRoute("/he/bees")({
  head: () => pageHead("/bees", "he"),
  component: () => <BeesPage lang="he" />,
});
