import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { PacketBistroPage } from "../pages/PacketBistro";

export const Route = createFileRoute("/projects/packet-bistro")({
  head: () => pageHead("/projects/packet-bistro", "en"),
  component: () => <PacketBistroPage lang="en" />,
});
