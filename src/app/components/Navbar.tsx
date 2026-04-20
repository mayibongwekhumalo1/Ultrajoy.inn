import { Link, useNavigate, useLocation } from "react-router";
import { MapPin, User, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const navLinkClass = (path: string) =>
    `relative text-sm font-medium transition-colors duration-200 group ${
      isActive(path)
        ? "text-primary"
        : "text-foreground hover:text-primary"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 py-2">
            <MapPin className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
            <span className="text-lg sm:text-xl font-bold text-primary">Ultrajoy Bookings</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link to="/search" className={navLinkClass("/search")}>
              Explore
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-200 ${isActive("/search") ? "w-full" : "w-0 group-hover:w-full"}`} />
            </Link>
            <Link to="/guides" className={navLinkClass("/guides")}>
              Guides Hub
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-200 ${isActive("/guides") ? "w-full" : "w-0 group-hover:w-full"}`} />
            </Link>
            <Link to="/dashboard" className={navLinkClass("/dashboard")}>
              Become a Provider
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-200 ${isActive("/dashboard") ? "w-full" : "w-0 group-hover:w-full"}`} />
            </Link>
            <Link to="/guide-login" className={navLinkClass("/guide-login")}>
              Guide Login
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-200 ${isActive("/guide-login") ? "w-full" : "w-0 group-hover:w-full"}`} />
            </Link>
            <button
              onClick={() => navigate("/search")}
              className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all hover:shadow-md active:scale-95 text-sm font-medium min-h-[44px]"
            >
              Book Now
            </button>
            <button className="p-2.5 rounded-full hover:bg-muted transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
              <User className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-lg hover:bg-muted transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-in fade-in slide-in-from-top-2">
            <div className="flex flex-col gap-2">
              <Link
                to="/search"
                className={`px-4 py-3.5 rounded-xl font-medium transition-colors min-h-[48px] flex items-center ${isActive("/search") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted hover:text-primary"}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Explore
              </Link>
              <Link
                to="/guides"
                className={`px-4 py-3.5 rounded-xl font-medium transition-colors min-h-[48px] flex items-center ${isActive("/guides") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted hover:text-primary"}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Guides Hub
              </Link>
              <Link
                to="/dashboard"
                className={`px-4 py-3.5 rounded-xl font-medium transition-colors min-h-[48px] flex items-center ${isActive("/dashboard") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted hover:text-primary"}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Become a Provider
              </Link>
              <Link
                to="/guide-login"
                className={`px-4 py-3.5 rounded-xl font-medium transition-colors min-h-[48px] flex items-center ${isActive("/guide-login") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted hover:text-primary"}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Guide Login
              </Link>
              <button
                onClick={() => {
                  navigate("/search");
                  setMobileMenuOpen(false);
                }}
                className="mt-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors font-medium min-h-[52px]"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}