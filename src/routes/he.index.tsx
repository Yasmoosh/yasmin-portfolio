import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { HomePage } from "../pages/Home";

export const Route = createFileRoute("/he/")({
  head: () => pageHead("/", "he"),
  component: () => <HomePage lang="he" />,
});
