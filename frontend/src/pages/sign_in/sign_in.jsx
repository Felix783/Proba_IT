import "./sign_in.css";
import "../input/input.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { saveUser } from "../../authentificator.js";
import mailIcon from "../../../assets/mail.png";
import lockIcon from "../../../assets/lock.png";

export default function SignInPage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    const values = new FormData(event.currentTarget);

    setIsSubmitting(true);
    try {
      const response = await fetch("http://localhost:6969/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.get("email"),
          password: values.get("password"),
        }),
      });
      const result = await response.json();

     if (!response.ok) {
         throw new Error(result.message || "Autentificarea nu a reusit.");
    }

      saveUser(result.user);
      navigate("/profile");
    } catch (error) {
      setMessage(
        error instanceof TypeError ? "Nu s-a putut contacta serverul." : error.message
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="signin-container" onSubmit={handleSubmit}>
      <div className="title-wrapper">
        <p>Bine ai revenit influencer IT!</p>
      </div>
      <div className="inputs-list">
        <div className="input-wrapper">
          <img src={mailIcon} alt="" />
          <input name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
        </div>
        <div className="input-wrapper">
          <img src={lockIcon} alt="" />
          <input name="password" type="password" placeholder="Password" aria-label="Password" autoComplete="current-password" required />
        </div>
      </div>
      {message && <p className="signin-message" role="status">{message}</p>}
      <div className="botton-wrapper">
        <button className="signin-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Se verifica..." : "Log in"}
        </button>
      </div>
      <div className="signup-link">
        <p>No account? Press here to <Link to="/signup">sign Up</Link></p>
      </div>
    </form>
  );
}