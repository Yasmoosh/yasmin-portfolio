import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { AboutPage } from "../pages/About";

export const Route = createFileRoute("/he/about")({
  head: () => pageHead("/about", "he"),
  component: () => <AboutPage lang="he" />,
});
