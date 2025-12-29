import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Skills", path: "/about" },
    { name: "Experience", path: "/experience" },
    { name: "Education", path: "/education" },
    { name: "Hire Me", path: "/hireme" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500
        ${
          scrolled
            ? "bg-[#141414]/95 backdrop-blur-md shadow-xl"
            : "bg-gradient-to-b from-black/90 via-black/40 to-transparent"
        }
      `}
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-4">

        {/* LEFT — LOGO + MENU */}
        <div className="flex items-center gap-10">
          {/* LOGO */}
          <Link to="/" className="group">
            <h1
              className="text-[#E50914] text-2xl font-extrabold tracking-tight
                         transition-transform group-hover:scale-105"
            >
              HARSHADA
            </h1>
          </Link>

          {/* DESKTOP MENU */}
          <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <li key={item.path} className="relative group">
                  <Link
                    to={item.path}
                    className={`transition-colors duration-300
                      ${
                        active
                          ? "text-white"
                          : "text-gray-300 hover:text-white"
                      }
                    `}
                  >
                    {item.name}
                  </Link>

                  {/* Netflix underline */}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] bg-[#E50914]
                      transition-all duration-300
                      ${
                        active
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }
                    `}
                  />
                </li>
              );
            })}
          </ul>
        </div>

        {/* RIGHT — PROFILE + MOBILE BUTTON */}
        <div className="flex items-center gap-4">
          {/* PROFILE */}
          <div className="relative group hidden md:block">
            <div
              className="w-10 h-10 bg-gradient-to-br from-[#E50914] to-red-600
                         text-white font-bold text-sm flex items-center
                         justify-center rounded-xl cursor-pointer
                         hover:scale-110 transition-all shadow-lg"
            >
              HK
            </div>

            {/* DROPDOWN */}
            <div
              className="absolute right-0 mt-3 w-48 bg-[#141414]
                         border border-white/10 rounded-md
                         opacity-0 invisible group-hover:opacity-100
                         group-hover:visible transition-all shadow-2xl"
            >
              <Link
                to="/about"
                className="block px-4 py-3 hover:bg-white/10 rounded-t-md"
              >
                View Profile
              </Link>
              <a
                href="#contact"
                className="block px-4 py-3 hover:bg-white/10"
              >
                Contact
              </a>
              <a
                href="/cv.pdf"
                className="block px-4 py-3 hover:bg-white/10 rounded-b-md"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-white p-2 hover:bg-white/20 rounded-xl transition"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg width="26" height="26" fill="none" stroke="currentColor">
              <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d={
                  mobileOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden
          ${mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div className="bg-[#141414] px-6 py-6 space-y-3 border-t border-white/10">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-md text-gray-300
                         hover:text-white hover:bg-white/10
                         border-l-4 border-transparent hover:border-[#E50914]"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
