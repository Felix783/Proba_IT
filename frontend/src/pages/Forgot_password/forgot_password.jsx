import "./forgot_password.css";
import "../input/input.css";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import mailIcon from "../../../assets/mail.png";
import lockIcon from "../../../assets/lock.png";

export default function ForgotPasswordPage() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        const form = event.currentTarget;
        const values = new FormData(form);
        const password = values.get("password");

        if (token && password !== values.get("confirmPassword")) {
            setMessage("Parolele nu coincid.");
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await fetch(`http://localhost:6969/api/${token ? "reset-password" : "forgot-password"}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(token
                    ? { token, password }
                    : { email: values.get("email") }),
            });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Cererea nu a reusit.");
            }

            setMessage(result.message);
            if (token && response.ok) {
                form.reset();
            }
        } catch (error) {
            setMessage(error.message || "Nu s-a putut contacta serverul.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form className={`forgot-password-container ${token ? "reset-mode" : ""}`} onSubmit={handleSubmit}>
            <div className="title-wrapper">
                <h2>{token ? "Choose a new password" : "Forgot Password"}</h2>
            </div>
            <div className="inputs-list">
                {token ? (
                    <>
                        <div className="input-wrapper">
                            <img src={lockIcon} alt="" />
                            <input name="password" type="password" placeholder="New password" aria-label="New password" autoComplete="new-password" minLength="8" maxLength="72" required />
                        </div>
                        <div className="input-wrapper">
                            <img src={lockIcon} alt="" />
                            <input name="confirmPassword" type="password" placeholder="Confirm new password" aria-label="Confirm new password" autoComplete="new-password" minLength="8" maxLength="72" required />
                        </div>
                    </>
                ) : (
                    <div className="input-wrapper">
                        <img src={mailIcon} alt="" />
                        <input name="email" type="email" placeholder="Enter your email" aria-label="Enter your email" autoComplete="email" required />
                    </div>
                )}
            </div>
            {message && <p className="forgot-password-message" role="status">{message}</p>}
            <div className="botton-wrapper">
                <button className="forgot-password-button" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Please wait..." : token ? "Change password" : "Send"}
                </button>
            </div>
        </form>
        
    );
}