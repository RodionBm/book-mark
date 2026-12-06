import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App, { normalizeUrl, STORAGE_KEY } from "./App";

beforeEach(() => localStorage.clear());

function addBookmark(name, url) {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: name } });
  fireEvent.change(screen.getByLabelText("URL"), { target: { value: url } });
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
}

test("normalizeUrl adds https and rejects unsafe or invalid input", () => {
  expect(normalizeUrl("example.com")).toBe("https://example.com/");
  expect(normalizeUrl("http://example.com/page")).toBe("http://example.com/page");
  expect(normalizeUrl("javascript:alert(1)")).toBeNull();
  expect(normalizeUrl("not a url")).toBeNull();
  expect(normalizeUrl("   ")).toBeNull();
});

test("saves a bookmark that opens in a new tab", () => {
  render(<App />);
  addBookmark("Example", "example.com");
  const link = screen.getByRole("link", { name: /Example/ });
  expect(link).toHaveAttribute("href", "https://example.com/");
  expect(link).toHaveAttribute("target", "_blank");
});

test("shows an error for an invalid URL and saves nothing", () => {
  render(<App />);
  addBookmark("Bad", "javascript:alert(1)");
  expect(screen.getByRole("alert")).toHaveTextContent("valid web address");
  expect(screen.queryByRole("link")).toBeNull();
});

test("deletes a bookmark", () => {
  render(<App />);
  addBookmark("Example", "example.com");
  fireEvent.click(screen.getByRole("button", { name: "Delete Example" }));
  expect(screen.queryByRole("link")).toBeNull();
});

test("keeps bookmarks after a reload", () => {
  const { unmount } = render(<App />);
  addBookmark("Example", "example.com");
  unmount();
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toHaveLength(1);
  render(<App />);
  expect(screen.getByRole("link", { name: /Example/ })).toBeInTheDocument();
});

test("shows the domain and filters with search", () => {
  render(<App />);
  addBookmark("Example", "www.example.com/docs");
  addBookmark("GitHub", "github.com");
  addBookmark("MDN", "developer.mozilla.org");
  addBookmark("Wikipedia", "wikipedia.org");
  expect(screen.getByText("example.com")).toBeInTheDocument();
  expect(screen.getByText("4 saved links")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Search bookmarks"), { target: { value: "git" } });
  expect(screen.getAllByRole("link")).toHaveLength(1);
  expect(screen.getByRole("link", { name: /GitHub/ })).toBeInTheDocument();
});
