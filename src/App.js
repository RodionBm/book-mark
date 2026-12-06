import { useEffect, useState } from "react";
import "./App.css";

export const STORAGE_KEY = "bookmarks";
const AVATAR_COLORS = ["#0ea5e9", "#14b8a6", "#8b5cf6", "#f59e0b", "#ef4444", "#22c55e", "#ec4899", "#6366f1"];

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

function hostname(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function avatarColor(text) {
  let hash = 0;
  for (const ch of text) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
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

  const query = search.trim().toLowerCase();
  const visible = query
    ? bookmarks.filter(b => b.title.toLowerCase().includes(query) || b.url.toLowerCase().includes(query))
    : bookmarks;

  return (
    <main className="page">
      <header className="header">
        <div className="logo" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 3h12a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <h1>Book Mark</h1>
          <p className="subtitle">
            {bookmarks.length === 0
              ? "Save your favourite links in one place"
              : `${bookmarks.length} saved link${bookmarks.length === 1 ? "" : "s"}`}
          </p>
        </div>
      </header>

      <section className="card">
        <form className="bookmark-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="title">Name</label>
            <input id="title" type="text" placeholder="My favourite site" value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="url">URL</label>
            <input id="url" type="url" inputMode="url" placeholder="example.com" value={url} onChange={e => setUrl(e.target.value)} />
          </div>
          <button type="submit" className="save">Save</button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      {bookmarks.length > 3 && (
        <input
          className="search"
          type="search"
          placeholder="Search bookmarks..."
          aria-label="Search bookmarks"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      )}

      {bookmarks.length === 0 ? (
        <div className="empty">
          <p className="empty-title">No bookmarks yet</p>
          <p>Add a name and a link above to save your first one.</p>
        </div>
      ) : visible.length === 0 ? (
        <p className="empty">No bookmarks match "{search}".</p>
      ) : (
        <ul className="bookmark-list">
          {visible.map(item => (
            <li key={item.id} className="bookmark">
              <span className="avatar" style={{ backgroundColor: avatarColor(item.title) }} aria-hidden="true">
                {item.title.charAt(0).toUpperCase()}
              </span>
              <a className="bookmark-link" href={item.url} target="_blank" rel="noopener noreferrer" title={item.url}>
                <span className="bookmark-title">{item.title}</span>
                <span className="bookmark-host">{hostname(item.url)}</span>
              </a>
              <button
                type="button"
                className="delete"
                onClick={() => deleteBookmark(item.id)}
                aria-label={`Delete ${item.title}`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
