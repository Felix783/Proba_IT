import "./Signup.css";
import InputPage from "../input/input.jsx";
export default function SignUpPage() {
    return (
        <div className="signup-container">
            <div className="title-wrapper">
                <p>Pregatit sa devii influencer?</p>
            </div>
            <div className="inputs-list">
                <InputPage />
                <InputPage />
                <InputPage />
                <InputPage />
                <InputPage />
            </div>
        </div>
    );
}