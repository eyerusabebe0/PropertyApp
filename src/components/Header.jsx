import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Building2, User, LogIn, LogOut, Menu, X, Home, LayoutDashboard } from "lucide-react";

function Header() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkUser = () => {
      const userData = localStorage.getItem("user");
      if (userData) {
        setUser(JSON.parse(userData));
      } else {
        setUser(null);
      }
    };

    checkUser();

    window.addEventListener("storage", checkUser);

    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("storage", checkUser);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  let dashboardPath = "/login";
  if (user) {
    if (user.role === "user") dashboardPath = "/user-dashboard";
    if (user.role === "owner") dashboardPath = "/owner-dashboard";
    if (user.role === "admin") dashboardPath = "/admin-dashboard";
  }

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
    setIsMenuOpen(false);
  };

  const navLinks = user
    ? [
        { path: "/", icon: Home, label: "Home" },
        { path: dashboardPath, icon: LayoutDashboard, label: "Dashboard" },
      ]
    : [];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${scrolled
            ? "shadow-xl py-2 border-b border-emerald-500/20 backdrop-blur-md"
            : "py-3"}
          ${document.body.classList.contains('dark') ? 'bg-[#1f2937]' : 'bg-white'}
        `}
      >
        <div className="container mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center gap-1 sm:gap-4 min-h-[48px]">
            
            {/* Logo */}
            <Link
              to="/"
              className="group flex items-center gap-1 sm:gap-2 transition-all duration-300 hover:scale-105 min-w-0"
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="relative flex-shrink-0">
                <Building2 className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-500 transition-all duration-300 group-hover:rotate-12" />
                <div className="absolute inset-0 bg-emerald-500 blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-base sm:text-xl font-bold bg-gradient-to-r from-emerald-500 to-emerald-400 bg-clip-text text-transparent truncate">
                  Bridge
                </span>
                <span className="text-[9px] sm:text-xs text-gray-500 -mt-1 truncate max-w-[80px]">
                  Find Your Dream Home
                </span>
              </div>
            </Link>

            {/* Desktop */}
            <div className="hidden md:flex items-center gap-3 sm:gap-6">
              {user && (
                <div className="flex items-center gap-4 mr-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="flex items-center gap-2 text-gray-300 hover:text-emerald-400 transition-all duration-300 text-sm font-medium group"
                    >
                      <link.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span>{link.label}</span>
                    </Link>
                  ))}
                </div>
              )}

              {!user ? (
                <Link
                  to="/login"
                  className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-5 py-2 rounded-full font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-emerald-500/20"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </Link>
              ) : (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-[#1f2937]/70 border border-emerald-500/20">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </span>
                    </div>
                    <div className="hidden lg:block">
                      <p className="text-white text-sm font-medium">{user.name}</p>
                      <p className="text-gray-400 text-xs capitalize">{user.role}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-all duration-300"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              )}
            </div>



            {/* Mobile Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-400 p-2 hover:bg-white/10 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              aria-label="Open menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed top-[56px] left-0 right-0 z-40 md:hidden transition-all duration-300 transform ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ minHeight: 'calc(100vh - 56px)' }}
      >
        <div className="bg-[#111827]/95 backdrop-blur-md border-b border-emerald-500/20 shadow-2xl w-full">
          <div className="px-2 py-4 sm:px-4">
            {!user ? (
              <div className="space-y-4">
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-3 rounded-xl font-semibold w-full text-sm"
                >
                  <LogIn className="w-5 h-5" />
                  <span>Sign In</span>
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-2 border border-emerald-500/50 text-emerald-400 px-4 py-3 rounded-xl font-semibold w-full text-sm hover:bg-emerald-500/10 transition"
                >
                  <User className="w-5 h-5" />
                  <span>Sign Up</span>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[#1f2937]/60 border border-emerald-500/20 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                    <span className="text-white font-bold text-base">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold truncate text-sm">{user.name}</p>
                    <p className="text-gray-400 text-xs truncate">{user.email}</p>
                    <p className="text-emerald-400 text-xs capitalize mt-1">{user.role}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-2 text-gray-300 hover:text-emerald-400 hover:bg-[#1f2937]/60 p-3 rounded-xl transition-all duration-300 text-sm"
                    >
                      <link.icon className="w-5 h-5" />
                      <span>{link.label}</span>
                    </Link>
                  ))}
                </div>

                <div className="border-t border-gray-800 my-4"></div>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 p-3 rounded-xl transition-all duration-300 w-full text-sm"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <div className="h-[56px] sm:h-[73px]"></div>
    </>
  );
}

export default Header;