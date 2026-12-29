import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { GardenKeepersPage } from "../pages/GardenKeepers";

export const Route = createFileRoute("/he/projects/garden-keepers")({
  head: () => pageHead("/projects/garden-keepers", "he"),
  component: () => <GardenKeepersPage lang="he" />,
});
