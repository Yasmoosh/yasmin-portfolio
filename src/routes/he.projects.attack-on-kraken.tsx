import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { AttackOnKrakenPage } from "../pages/AttackOnKraken";

export const Route = createFileRoute("/he/projects/attack-on-kraken")({
  head: () => pageHead("/projects/attack-on-kraken", "he"),
  component: () => <AttackOnKrakenPage lang="he" />,
});
