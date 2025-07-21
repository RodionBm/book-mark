import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

function MyElement() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [bookmarks, setBookmarks] = useState([]);

  function save() {
    const trimmedTitle = title.trim();
    const trimmedUrl = url.trim();
    if (!trimmedTitle || !trimmedUrl) return;

    const newItem = {
      id: Date.now(),
      title: trimmedTitle,
      url: trimmedUrl,
    };

    setBookmarks([...bookmarks, newItem]);
    setTitle("");
    setUrl("");
  }

  function deleteBookmark(id) {
    setBookmarks(bookmarks.filter(item => item.id !== id));
  }

  return (
    <div style={{backgroundColor: "gray", border: "solid", marginLeft: "350px", borderRadius: "30px", textAlign: "center", width: "900px", marginTop: "50px"}}>
      <input
        type="text"
        placeholder="Name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{width: "140px", boxSizng: "border-box", border: "2px solid #ccc", borderRadius: "8px"}}
      />
      <input
        type="text"
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{width: "140px", boxSizng: "border-box", border: "2px solid #ccc", borderRadius: "8px"}}
      />
      <button onClick={save} style={{backgroundColor: "aqua", borderRadius: "8px"}}>Save</button>

      <ul>
        {bookmarks.map(item => (
          <li key={item.id}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "blue",
                cursor: "pointer"
              }}
            >
              {item.title}
            </a>
            <button onClick={() => deleteBookmark(item.id)} style={{ marginLeft: "10px", color: "red" }}>
              &times;
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<MyElement />);
