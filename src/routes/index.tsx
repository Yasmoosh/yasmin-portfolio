import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { HomePage } from "../pages/Home";

export const Route = createFileRoute("/")({
  head: () => pageHead("/", "en"),
  component: () => <HomePage lang="en" />,
});
