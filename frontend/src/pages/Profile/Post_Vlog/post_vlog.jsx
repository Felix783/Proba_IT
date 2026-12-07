import "./post_vlog.css";
import { useState } from "react";
import { getSavedUser } from "../../../authentificator.js";

export default function PostVlog({ onClose }) {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    const user = getSavedUser();
    if (!user?.id) {
      setMessage("Autentifica-te ca sa postezi un vlog.");
      return;
    }

    const form = event.currentTarget;
    const values = new FormData(form);

    setIsSubmitting(true);
    try {
      const response = await fetch("http://localhost:6969/api/vlogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          videoName: values.get("videoName"),
          description: values.get("description"),
          tags: values.get("tags"),
          owner: user.id,
        }),
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.message || "Nu s-a putut salva vlogul.");
      onClose();
    } catch (error) {
      setMessage(error.message || "Nu s-a putut contacta serverul.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="post-container" onSubmit={handleSubmit}>
      <button className="post-close" type="button" onClick={onClose}>✕</button>

      <div className="post-preview">
        <label className="post-upload-button">
          📎 Upload video
          <input type="file" accept="video/*" hidden />
        </label>
      </div>

      <div className="post-Fields">
        <label className="post-field">
          Video name:
          <input className="post-input" name="videoName" maxLength="100" required />
        </label>
        <label className="post-field">
          Description:
          <input className="post-input" name="description" maxLength="1000" />
        </label>
        <label className="post-field">
          Tags:
          <input className="post-input" name="tags" required />
        </label>
        {message && <p className="post-message" role="status">{message}</p>}
        <button className="post-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Post vlog"}
        </button>
      </div>
    </form>
  );
}
