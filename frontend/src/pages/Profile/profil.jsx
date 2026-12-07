import { useEffect, useState } from "react";
import "./profil.css";
import PostVlog from "./post_vlog/post_vlog.jsx";
import { getSavedUser, saveUser } from "../../authentificator.js";

function randomName() {
  const words = ["Pixel", "Turbo", "Nova", "Byte", "Cosmic", "Ninja", "Echo", "Vortex"];
  const word = words[Math.floor(Math.random() * words.length)];
  const number = Math.floor(Math.random() * 9000) + 1000;
  return word + number;
}
export default function ProfilePage() {
  const [user, setUser] = useState(getSavedUser);
  const [username, setUsername] = useState(() => getSavedUser()?.username || randomName());
  const [subscribers, setSubscribers] = useState(0);
  const [editing, setEditing] = useState(false);
  const [showPost, setShowPost] = useState(false);
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [videos, setVideos] = useState([]);
  const [vlogsMessage, setVlogsMessage] = useState("");
  const [isLoadingVlogs, setIsLoadingVlogs] = useState(Boolean(user?.id));

  useEffect(() => {
    if (showPost || !user?.id) return;

    let isCurrent = true;
    fetch(`http://localhost:6969/api/vlogs?owner=${encodeURIComponent(user.id)}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Nu s-au putut incarca vlogurile.");
        }
        return data;
      })
      .then((data) => {
        if (isCurrent) setVideos(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        if (!isCurrent) return;
        setVideos([]);
        setVlogsMessage(error.message || "Nu s-au putut incarca vlogurile.");
      })
      .finally(() => {
        if (isCurrent) setIsLoadingVlogs(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [showPost, user?.id]);

  function closePost() {
    setVlogsMessage("");
    setIsLoadingVlogs(true);
    setShowPost(false);
  }

  async function saveProfile() {
    const cleanUsername = username.trim();
    if (!cleanUsername || cleanUsername.length > 20) {
      setMessage("Numele trebuie sa aiba intre 1 si 20 de caractere.");
      return;
    }
    if (!user?.id) {
      setMessage("Autentifica-te din nou pentru a salva profilul.");
      return;
    }

    setIsSaving(true);
    setMessage("");
    try {
      const response = await fetch(`http://localhost:6969/api/users/${encodeURIComponent(user.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: cleanUsername }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Nu s-a putut salva profilul.");
      }

      const updatedUser = { ...user, ...result.user };
      saveUser(updatedUser);
      setUser(updatedUser);
      setUsername(updatedUser.username);
      setEditing(false);
    } catch (error) {
      setMessage(error.message || "Nu s-a putut contacta serverul.");
    } finally {
      setIsSaving(false);
    }
  }

  if (showPost) {
    return <PostVlog onClose={closePost} />;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">📷</div>
        <div>
          {editing ? (
            <input
              className="profile-input profile-name-input"
              value={username}
              maxLength={20}
              onChange={(e) => setUsername(e.target.value)}
            />
          ) : (
            <h1 className="profile-name">{username}</h1>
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
            <button
              className="profile-button"
              onClick={editing ? saveProfile : () => {
                setMessage("");
                setEditing(true);
              }}
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : editing ? "Save" : "Edit Profile"}
            </button>
          </div>
          {message && <p className="profile-message" role="status">{message}</p>}
        </div>
      </div>

      <div className="profile-toolbar">
        <button className="profile-button" onClick={() => setShowPost(true)}>Create Post</button>
        <h2>My Vlogs</h2>
        <button className="profile-button">Filters</button>
      </div>

      <div className="profile-videos">
        {isLoadingVlogs && <p className="profile-message">Se incarca vlogurile...</p>}
        {!isLoadingVlogs && vlogsMessage && <p className="profile-message" role="status">{vlogsMessage}</p>}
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