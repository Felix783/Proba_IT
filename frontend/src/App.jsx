import './App.css'
import logo from '../assets/logo.png'
import SignInPage from './pages/sign_in/sign_in.jsx'
import SignUpPage from './pages/sign_up/Signup.jsx'
import ForgotPasswordPage from './pages/Forgot_password/forgot_password.jsx'
import ProfilePage from './pages/Profile/profil.jsx'
import { Link, Routes, Route, useLocation } from "react-router-dom";

function App() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/" className="navbar-brand">
            <span>Vlog</span>
            <img src={logo} alt="Logo" />
          </Link>
        </div>

       <div className="navbar-links">
      <Link to="/search" className={pathname === "/search" ? "active" : ""}>Search</Link>
      <Link to="/signin" className={pathname === "/signin" ? "active" : ""}>Login</Link>
      <Link to="/signup" className={pathname === "/signup" ? "active" : ""}>Register</Link>
      </div>
      </nav> 

      <div className="app-shell">
        <div className="background-section background-one">
          <main className="page-layer">
            <Routes>
              <Route path="/signin" element={<SignInPage />} />
              <Route path="/signup" element={<SignUpPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </main>
        </div>
        {isHome && <div className="background-section background-two" />}
      </div>
    </>
  )
}

export default App