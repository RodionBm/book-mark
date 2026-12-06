import { useEffect, useState } from "react";
import "./App.css";

export const STORAGE_KEY = "bookmarks";

function loadBookmarks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// Returns a full http(s) URL, or null if the input is not a valid web address.
// "example.com" becomes "https://example.com"; other schemes such as
// "javascript:" are rejected so a bookmark can never run code.
export function normalizeUrl(input) {
  const value = input.trim();
  if (!value) return null;
  const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(value);
  try {
    const url = new URL(hasScheme ? value : `https://${value}`);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".") && url.hostname !== "localhost") return null;
    return url.href;
  } catch {
    return null;
  }
}

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [bookmarks, setBookmarks] = useState(loadBookmarks);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // storage full or disabled: the list still works, it just isn't kept
    }
  }, [bookmarks]);

  function handleSubmit(event) {
    event.preventDefault(); // Save button and Enter key
    const trimmedTitle = title.trim();
    const fullUrl = normalizeUrl(url);
    if (!trimmedTitle) {
      setError("Please enter a name.");
      return;
    }
    if (!fullUrl) {
      setError("Please enter a valid web address, e.g. example.com");
      return;
    }
    setBookmarks(current => [...current, { id: newId(), title: trimmedTitle, url: fullUrl }]);
    setTitle("");
    setUrl("");
    setError("");
  }

  function deleteBookmark(id) {
    setBookmarks(current => current.filter(item => item.id !== id));
  }

  return (
    <main className="card">
      <h1>Book Mark</h1>

      <form className="bookmark-form" onSubmit={handleSubmit} noValidate>
        <label className="visually-hidden" htmlFor="title">Name</label>
        <input
          id="title"
          type="text"
          placeholder="Name"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <label className="visually-hidden" htmlFor="url">URL</label>
        <input
          id="url"
          type="url"
          inputMode="url"
          placeholder="URL"
          value={url}
          onChange={e => setUrl(e.target.value)}
        />
        <button type="submit">Save</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}

      {bookmarks.length === 0 ? (
        <p className="empty">No bookmarks yet.</p>
      ) : (
        <ul className="bookmark-list">
          {bookmarks.map(item => (
            <li key={item.id}>
              <a href={item.url} target="_blank" rel="noopener noreferrer" title={item.url}>
                {item.title}
              </a>
              <button
                type="button"
                className="delete"
                onClick={() => deleteBookmark(item.id)}
                aria-label={`Delete ${item.title}`}
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
