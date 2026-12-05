import "./Signup.css";
import InputPage from "../input/input.jsx";
import { useNavigate } from "react-router-dom";

export default function SignUpPage() {
    const navigate = useNavigate();
    return (
        <div className="signup-container">
            <div className="title-wrapper">
                <p>Pregatit sa devii influencer?</p>
            </div>
            <div className="inputs-list">
                <InputPage tip="text" holder="Full Name" />
                <InputPage tip="email" holder="Email" />
                <InputPage tip="telefon" holder="Phone Number" />
                <InputPage tip="password" holder="Password" />
                <InputPage tip="password" holder="Confirm Password" />
            </div>
            <div className="botton-wrapper">
                <div className="signup-button" onClick={() => navigate("/profile")}>
                    Sign Up
                </div>
            </div>
        </div>
    );
}