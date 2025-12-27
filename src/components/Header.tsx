import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "About", href: isHomePage ? "#about" : "/#about", isAnchor: isHomePage },
    { label: "Menus", href: "/menu", isAnchor: false },
    { label: "Gallery", href: "/gallery", isAnchor: false },
    { label: "Specials", href: isHomePage ? "#specials" : "/#specials", isAnchor: isHomePage },
    { label: "Gift Cards", href: "/gift-cards", isAnchor: false },
    { label: "Private Events", href: "/private-events", isAnchor: false },
    { label: "Contact", href: isHomePage ? "#contact" : "/#contact", isAnchor: isHomePage },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || !isHomePage
          ? "bg-background/95 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-start">
            <span className={`font-display text-2xl font-semibold tracking-wide transition-colors ${
              isScrolled || !isHomePage ? "text-primary" : "text-cream"
            }`}>
              Café Provence
            </span>
            <span className={`text-xs tracking-[0.3em] uppercase transition-colors ${
              isScrolled || !isHomePage ? "text-muted-foreground" : "text-cream/70"
            }`}>
              Prairie Village
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              item.isAnchor ? (
                <a
                  key={item.label}
                  href={item.href}
                  className={`transition-colors duration-300 font-medium text-sm tracking-wide ${
                    isScrolled || !isHomePage
                      ? "text-foreground/80 hover:text-primary"
                      : "text-cream/90 hover:text-cream"
                  }`}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`transition-colors duration-300 font-medium text-sm tracking-wide ${
                    isScrolled || !isHomePage
                      ? "text-foreground/80 hover:text-primary"
                      : "text-cream/90 hover:text-cream"
                  } ${location.pathname === item.href ? "text-primary" : ""}`}
                >
                  {item.label}
                </Link>
              )
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:9133845998"
              className={`flex items-center gap-2 transition-colors ${
                isScrolled || !isHomePage ? "text-muted-foreground hover:text-primary" : "text-cream/80 hover:text-cream"
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">(913) 384-5998</span>
            </a>
            <Button variant="hero" size="default" asChild>
              <a
                href="https://www.opentable.com/restref/client/?restref=1072&lang=en-US"
                target="_blank"
                rel="noopener noreferrer"
              >
                Reserve
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 ${isScrolled || !isHomePage ? "text-foreground" : "text-cream"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/98 backdrop-blur-md border-t border-border"
          >
            <div className="py-6 px-4 flex flex-col gap-3">
              {navItems.map((item) => (
                item.isAnchor ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-foreground py-2 font-medium hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={`text-foreground py-2 font-medium hover:text-primary transition-colors ${
                      location.pathname === item.href ? "text-primary" : ""
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              ))}
              <div className="pt-4 border-t border-border">
                <a
                  href="tel:9133845998"
                  className="flex items-center gap-2 text-muted-foreground mb-4"
                >
                  <Phone className="w-4 h-4" />
                  <span>(913) 384-5998</span>
                </a>
                <Button variant="hero" size="lg" className="w-full" asChild>
                  <a
                    href="https://www.opentable.com/restref/client/?restref=1072&lang=en-US"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Reserve a Table
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;