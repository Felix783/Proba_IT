import "./forgot_password.css";
import InputPage from "../input/input.jsx";

export default function ForgotPasswordPage() {
    return (
        <div className="forgot-password-container">
            <div className="title-wrapper">
                <h>Forgot Password</h>
            </div>
            <div className="inputs-list">
                <InputPage tip="email" holder="Enter your email" />
            </div>
            <div className="botton-wrapper">
                <div className="forgot-password-button">Send</div>
            </div>
        </div>
        
    );
}