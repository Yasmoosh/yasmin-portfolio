import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { BlipPage } from "../pages/Blip";

export const Route = createFileRoute("/he/projects/blip")({
  head: () => pageHead("/projects/blip", "he"),
  component: () => <BlipPage lang="he" />,
});
