import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream/90 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-display text-2xl mb-4 text-cream">Café Provence</h3>
              <p className="text-cream/70 leading-relaxed mb-4">
                Authentic French cuisine in the heart of Prairie Village, Kansas City.
              </p>
              <p className="font-display italic text-gold-light">
                Bienvenue à notre table
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="font-display text-lg mb-4 text-cream">Explore</h4>
              <nav className="space-y-2">
                <Link to="/menu" className="block text-cream/70 hover:text-gold transition-colors">
                  Menus
                </Link>
                <Link to="/gallery" className="block text-cream/70 hover:text-gold transition-colors">
                  Photo Gallery
                </Link>
                <Link to="/gift-cards" className="block text-cream/70 hover:text-gold transition-colors">
                  Gift Cards
                </Link>
                <Link to="/private-events" className="block text-cream/70 hover:text-gold transition-colors">
                  Private Events
                </Link>
              </nav>
            </motion.div>

            {/* More Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <h4 className="font-display text-lg mb-4 text-cream">Information</h4>
              <nav className="space-y-2">
                <a href="/#about" className="block text-cream/70 hover:text-gold transition-colors">
                  About Us
                </a>
                <a href="/#specials" className="block text-cream/70 hover:text-gold transition-colors">
                  Weekly Specials
                </a>
                <a href="/#hours" className="block text-cream/70 hover:text-gold transition-colors">
                  Hours & Location
                </a>
                <a
                  href="https://cafeprovencekc.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-cream/70 hover:text-gold transition-colors"
                >
                  French Market <ExternalLink className="w-3 h-3" />
                </a>
              </nav>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="font-display text-lg mb-4 text-cream">Contact</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold mt-0.5" />
                  <div>
                    <p className="text-cream/70">3936 W. 69th Terrace</p>
                    <p className="text-cream/70">Prairie Village, KS 66208</p>
                  </div>
                </div>
                <a
                  href="tel:9133845998"
                  className="flex items-center gap-3 text-cream/70 hover:text-gold transition-colors"
                >
                  <Phone className="w-5 h-5 text-gold" />
                  <span>(913) 384-5998</span>
                </a>
                <a
                  href="mailto:info@cafeprovencekc.com"
                  className="flex items-center gap-3 text-cream/70 hover:text-gold transition-colors"
                >
                  <Mail className="w-5 h-5 text-gold" />
                  <span>info@cafeprovencekc.com</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-cream/50 text-sm">
              © {currentYear} Café Provence. All rights reserved.
            </p>
            <p className="text-cream/50 text-sm">
              In the Shops of Prairie Village
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;