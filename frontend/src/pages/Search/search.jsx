import "./search.css";
import filterIcon from "../../../assets/Filtru.png";

function VideoCard({ video }) {
  return (
    <div className="search-card">
      <div className="search-card-thumb">
        {video.thumbnail ? <img src={video.thumbnail} alt="" /> : "▷"}
      </div>
      <div className="search-card-top">
        <h3 className="search-card-title">{video.title}</h3>
        <span className="search-card-likes">🧡 {video.likes}</span>
      </div>
      <p className="search-card-views">{video.views} views</p>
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
  const videos = [];
  const mostLiked = [];

  return (
    <div className="search-container">
      <div className="search-bar">
        <input placeholder="Search" />
        <button>🔍</button>
      </div>

      <div className="search-columns">
        <section className="search-main">
          <h1>VLOGURI IT</h1>
          <button className="search-filters" type="button">
            <img className="search-filter-icon" src={filterIcon} alt="" />
            Filters
          </button>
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