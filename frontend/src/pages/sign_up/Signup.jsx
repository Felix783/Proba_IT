import "./Signup.css";
import "../input/input.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveUser } from "../../authentificator.js";
import personIcon from "../../../assets/person.png";
import mailIcon from "../../../assets/mail.png";
import phoneIcon from "../../../assets/phone.png";
import lockIcon from "../../../assets/lock.png";

export default function SignUpPage() {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        const form = event.currentTarget;
        const values = new FormData(form);
        const password = values.get("password");

        if (password !== values.get("confirmPassword")) {
            setMessage("Parolele nu coincid.");
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await fetch("http://localhost:6969/api/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: values.get("name"),
                    email: values.get("email"),
                    phone: values.get("phone"),
                    //passwordhash: await bcrypt.hash(password, 10),
                    password,
                }),
            });
            const result = await response.json();

            if (!response.ok) {
            throw new Error(result.message || "Inregistrarea nu a reusit.");
        }
        saveUser(result.user);
        navigate("/profile");
        } catch (error) {
            setMessage(error.message || "Nu s-a putut contacta serverul.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form className="signup-container" onSubmit={handleSubmit}>
            <div className="title-wrapper">
                <p>Pregatit sa devii influencer?</p>
            </div>
            <div className="inputs-list">
                <div className="input-wrapper">
                    <img src={personIcon} alt="" />
                    <input name="name" type="text" placeholder="Full Name" aria-label="Full Name" autoComplete="name" required />
                </div>
                <div className="input-wrapper">
                    <img src={mailIcon} alt="" />
                    <input name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="email" required />
                </div>
                <div className="input-wrapper">
                    <img src={phoneIcon} alt="" />
                    <input name="phone" type="tel" placeholder="Phone Number" aria-label="Phone Number" autoComplete="tel" required />
                </div>
                <div className="input-wrapper">
                    <img src={lockIcon} alt="" />
                    <input name="password" type="password" placeholder="Password" aria-label="Password" autoComplete="new-password" minLength="8" maxLength="72" required />
                </div>
                <div className="input-wrapper">
                    <img src={lockIcon} alt="" />
                    <input name="confirmPassword" type="password" placeholder="Confirm Password" aria-label="Confirm Password" autoComplete="new-password" minLength="8" maxLength="72" required />
                </div>
            </div>
            {message && <p className="signup-message" role="status">{message}</p>}
            <div className="botton-wrapper">
                <button className="signup-button" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Se creeaza contul..." : "Sign Up"}
                </button>
            </div>
        </form>
    );
}