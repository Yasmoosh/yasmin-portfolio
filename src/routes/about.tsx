import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { AboutPage } from "../pages/About";

export const Route = createFileRoute("/about")({
  head: () => pageHead("/about", "en"),
  component: () => <AboutPage lang="en" />,
});
