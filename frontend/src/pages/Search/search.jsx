import "./search.css";
import filterIcon from "../../../assets/Filtru.png";
import { useEffect, useState } from "react";

function VideoCard({ video }) {
  return (
    <div className="search-card">
      <div className="search-card-thumb">
        {video.thumbnail ? <img src={video.thumbnail} alt="" /> : "▷"}
      </div>
      <div className="search-card-top">
        <h3 className="search-card-title">{video.title}</h3>
        <span className="search-card-likes">🧡 {video.likes ?? 0}</span>
      </div>
      <p className="search-card-views">{video.views ?? 0} views</p>
      <div className="search-card-tags">
        Tags:
        {(video.tags || []).map((tag) => (
          <span className="search-card-tag" key={tag}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default function SearchPage() {
  const [videos, setVideos] = useState([]);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const mostLiked = [];

  useEffect(() => {
    let ignore = false;

    fetch(`http://localhost:6969/api/vlogs?q=${encodeURIComponent(search)}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Nu s-au putut incarca vlogurile.");
        }
        return data;
      })
      .then((data) => {
        if (ignore) return;
        if (!Array.isArray(data)) {
          throw new Error("Formatul listei de vloguri este invalid.");
        }
        setVideos(data);
        setMessage(data.length ? "" : "Niciun vlog gasit.");
      })
      .catch((error) => {
        if (ignore) return;
        setVideos([]);
        setMessage(error.message || "Nu s-au putut incarca vlogurile.");
      });

    return () => {
      ignore = true;
    };
  }, [search]);

  function handleSearch(event) {
    event.preventDefault();
    setSearch(query.trim());
  }

  return (
    <div className="search-container">
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          placeholder="Search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      <div className="search-columns">
        <section className="search-main">
          <h1>VLOGURI IT</h1>
          <button className="search-filters" type="button">
            <img className="search-filter-icon" src={filterIcon} alt="" />
            Filters
          </button>
          {message && <p className="search-message" role="status">{message}</p>}
          <div className="search-grid">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>

        <aside className="search-liked">
          <h2>MOST LIKED</h2>
          <div className="search-liked-list">
            {mostLiked.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}