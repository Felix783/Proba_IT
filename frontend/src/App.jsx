import './App.css'    
import logo from '../assets/logo.png'
import SignInPage from './pages/sign_in/sign_in.jsx'
import SignUpPage from './pages/sign_up/Signup.jsx'
import ForgotPasswordPage from './pages/Forgot_password/forgot_password.jsx'
import ProfilePage from './pages/Profile/profil.jsx'
import { Link, Routes, Route } from "react-router-dom";
function App() {

  return (
<>
  <nav className="navbar">
    <div className="navbar-brand">
      <span>Vlog</span>
      <img src={logo} alt="Logo" />
    </div>

    <div className="navbar-links">
      <Link to="/">Search</Link>
      <Link to="/signin">Login</Link>
      <Link to="/signup">Register</Link>
    </div>
  </nav>


  <div className="app-shell">
    <div className="background-section background-one" />
    <div className="background-section background-two">
      <main className="page-layer">
        <Routes>
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Routes>
      </main>
    </div>
  </div>
</>
  )
}

export default App
   