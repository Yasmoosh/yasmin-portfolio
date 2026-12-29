import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../content/meta";
import { BooksPage } from "../pages/Books";

export const Route = createFileRoute("/he/books")({
  head: () => pageHead("/books", "he"),
  component: () => <BooksPage lang="he" />,
});
