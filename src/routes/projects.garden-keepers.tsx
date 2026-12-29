import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { GardenKeepersPage } from "../pages/GardenKeepers";

export const Route = createFileRoute("/projects/garden-keepers")({
  head: () => pageHead("/projects/garden-keepers", "en"),
  component: () => <GardenKeepersPage lang="en" />,
});
