import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { MadeToMeasurePage } from "../pages/MadeToMeasure";

export const Route = createFileRoute("/he/projects/made-to-measure")({
  head: () => pageHead("/projects/made-to-measure", "he"),
  component: () => <MadeToMeasurePage lang="he" />,
});
