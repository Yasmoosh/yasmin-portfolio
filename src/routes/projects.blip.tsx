import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { BlipPage } from "../pages/Blip";

export const Route = createFileRoute("/projects/blip")({
  head: () => pageHead("/projects/blip", "en"),
  component: () => <BlipPage lang="en" />,
});
