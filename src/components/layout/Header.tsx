import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Squad", path: "/squad" },
  { label: "Coaches", path: "/coaches" },
  { label: "Analytics", path: "/analytics" },
  { label: "Trophy Museum", path: "/trophy-museum" },
  { label: "History", path: "/history" },
  { label: "Matches", path: "/matches" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || mobileMenuOpen
          ? "bg-primary/98 glass-effect shadow-2xl"
          : "bg-gradient-to-b from-primary/80 to-transparent"
      }`}
    >
      {/* Thin gold accent line */}
      <div className={`h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent transition-opacity duration-500 ${isScrolled ? 'opacity-100' : 'opacity-0'}`} />

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-18 md:h-22 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.img
              whileHover={{ scale: 1.08, rotate: 3 }}
              whileTap={{ scale: 0.95 }}
              src="/images/real-madrid-crest.png"
              alt="Real Madrid C.F."
              className="w-11 h-11 md:w-14 md:h-14 object-contain drop-shadow-lg group-hover:drop-shadow-[0_0_12px_hsl(45,100%,53%,0.5)] transition-all duration-300"
            />
            <div className="hidden sm:flex flex-col">
              <span className="font-serif text-lg font-bold text-primary-foreground tracking-wide leading-tight">
                Real Madrid
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-primary-foreground/40 font-medium">
                Fan Platform
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative px-4 py-2.5 text-[13px] font-medium tracking-wide uppercase transition-colors rounded-lg group"
                >
                  <span className={isActive ? "text-secondary" : "text-primary-foreground/70 group-hover:text-primary-foreground"}>
                    {link.label}
                  </span>
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-secondary rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {/* Hover indicator */}
                  {!isActive && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary-foreground/30 rounded-full group-hover:w-5 transition-all duration-300" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-primary-foreground p-2.5 rounded-xl hover:bg-primary-foreground/10 transition-colors"
          >
            <AnimatePresence mode="wait">
              {mobileMenuOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-primary/98 glass-effect border-t border-primary-foreground/5"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Link
                    to={link.path}
                    className={`px-5 py-3.5 text-sm font-medium tracking-wide uppercase rounded-xl transition-all duration-300 block ${
                      location.pathname === link.path
                        ? "text-secondary bg-secondary/10 border-l-2 border-secondary"
                        : "text-primary-foreground/60 hover:text-primary-foreground hover:bg-primary-foreground/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
