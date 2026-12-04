import "./sign_in.css";
import InputPage from "../input/input.jsx";
import { Link} from "react-router-dom";
export default function SignInPage() {
  return (
    <div className="signin-container">
      <div className="title-wrapper">
        <p>Bine ai revenit influencer IT!</p>
      </div>
      <div className="inputs-list">
        <InputPage tip="email" holder="Email" />
        <InputPage tip="password" holder="Password" />
      </div>
      <div className="botton-wrapper">
        <div className="signin-button">Log in</div>
      </div>
      <div className="Forgot-password-link">
        <p><Link to="/forgot-password">Forgot password?</Link></p>
      </div>
      <div className="signup-link">
        <p>No account? Press here to <Link to="/signup">sign Up</Link></p>
      </div>
    </div>
  );
}