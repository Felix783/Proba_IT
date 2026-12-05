import { useState } from "react";
import "./profil.css";
import PostVlog from "./post_vlog/post_vlog.jsx";

function randomName() {
  const words = ["Pixel", "Turbo", "Nova", "Byte", "Cosmic", "Ninja", "Echo", "Vortex"];
  const word = words[Math.floor(Math.random() * words.length)];
  const number = Math.floor(Math.random() * 9000) + 1000;
  return word + number;
}

export default function ProfilePage() {
  const [name, setName] = useState(randomName);
  const [subscribers, setSubscribers] = useState(0);
  const [editing, setEditing] = useState(false);
  const [showPost, setShowPost] = useState(false);
  const videos = [];
  function toggleEdit() {
    if (editing && name.trim() === "") setName(randomName());
    setEditing(!editing);
  }
  if (showPost) {
    return <PostVlog onClose={() => setShowPost(false)} />;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">📷</div>
        <div>
          {editing ? (
            <input
              className="profile-input profile-name-input"
              value={name}
              maxLength={20}
              onChange={(e) => setName(e.target.value)}
            />
          ) : (
            <h1 className="profile-name">{name}</h1>
          )}

          <div className="profile-stats">
            {editing ? (
              <label>
                Subscribers :
                <input
                  type="number"
                  min="0"
                  className="profile-input"
                  value={subscribers}
                  onChange={(e) => setSubscribers(Math.max(0, Number(e.target.value)))}
                />
              </label>
            ) : (
              <span>Subscribers : {subscribers}</span>
            )}
            <button className="profile-button" onClick={toggleEdit}>
              {editing ? "Save" : "Edit Profile"}
            </button>
          </div>
        </div>
      </div>

      <div className="profile-toolbar">
        <button className="profile-button" onClick={() => setShowPost(true)}>Create Post</button>
        <h2>My Vlogs</h2>
        <button className="profile-button">Filters</button>
      </div>

      <div className="profile-videos">
        {videos.map((video) => (
          <div className="profile-video" key={video.id}>
            <div className="profile-video-thumb">▷</div>
            <p className="profile-video-title">{video.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}