  import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import NetflixIntro from "./components/intro/NetflixIntro";
import WhoIsWatching from "./pages/WhoIsWatching";
import Navbar from "./components/layout/Navbar";

import Home from "./pages/Home";
import AboutPage from "./pages/About";
import EducationPage from "./pages/Education";
import ExperiencePage from "./pages/Experience";
import HireMe from "./pages/Hireme";
import ProjectDetail from "./pages/ProjectDetails";
import DwarkaPage from './pages/DwarkaPage';


/* 🔹 LAYOUT COMPONENT */
function Layout() {
  const location = useLocation();

  // Hide navbar on intro & who's watching
  const hideNavbar =
    location.pathname === "/intro" ||
    location.pathname === "/select" ||
    location.pathname === "/";

  return (
    <div className="min-h-screen bg-black text-white">
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Navigate to="/intro" />} />
        <Route path="/intro" element={<NetflixIntro />} />
        <Route path="/select" element={<WhoIsWatching />} />

        {/* MAIN APP */}
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/education" element={<EducationPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/hireme" element={<HireMe />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/dwarka/:7" element={<DwarkaPage />} />
      </Routes>
    </div>
  );
}

/* 🔹 APP ROOT */
function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
