import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { BooksPage } from "../pages/Books";

export const Route = createFileRoute("/books")({
  head: () => pageHead("/books", "en"),
  component: () => <BooksPage lang="en" />,
});
