import "./post_vlog.css";

export default function PostVlog({ onClose }) {
  return (
    <div className="post-container">
      <button className="post-close" onClick={onClose}>✕</button>

      <div className="post-preview">
        <label className="post-upload-button">
          📎 Upload video
          <input type="file" accept="video/*" hidden />
        </label>
      </div>

      <div className="post-Fields">
        <label className="post-field">
          Video name:
          <input className="post-input" />
        </label>
        <label className="post-field">
          Description:
          <input className="post-input" />
        </label>
        <label className="post-field">
          Tags:
          <input className="post-input" />
        </label>
        <button className="post-submit">Post vlog</button>
      </div>
    </div>
  );
}