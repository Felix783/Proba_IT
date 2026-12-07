import './App.css'
import logo from '../assets/logo.png'
import frame from '../assets/Group.png'
import icons from '../assets/icons.png'
import SignInPage from './pages/sign_in/sign_in.jsx'
import SignUpPage from './pages/sign_up/Signup.jsx'
import ProfilePage from './pages/Profile/profil.jsx'
import SearchPage from './pages/Search/search.jsx'      
import { Link, Routes, Route, useLocation } from "react-router-dom";
import { getSavedUser } from "./authentificator.js";

function App() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const user = getSavedUser();
  const accountPath = user?.id ? "/profile" : "/signin";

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
       <Link to={accountPath} className={pathname === accountPath ? "active" : ""}>
         {user?.id ? "Profile" : "Login"}
       </Link>
      <Link to="/signup" className={pathname === "/signup" ? "active" : ""}>Register</Link>
      </div>
      </nav> 

      <div className="app-shell">
  <div className="background-section background-one">
    {isHome && <img src={frame} className="home-frame" alt="" />}
    <main className="page-layer">
      <Routes>
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/search" element= {<SearchPage />}/>
      </Routes>
    </main>
  </div>

  {isHome && (
    <>
      <div className="home-banner">
        <p>Bine ai venit la platforma de vloguri a departamentului de IT!</p>
      </div>
      <div className="background-section background-two">
        <img src={icons} className="home-icons" alt="" />
      </div>
     </>
    )}
    </div>
    </>
  )
}

export default App