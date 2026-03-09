import { Link } from "react-router-dom";
import { Instagram, Twitter, Youtube, Facebook, ArrowUpRight, Heart } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = {
  explore: [
    { label: "Matches", path: "/matches" },
    { label: "Squad", path: "/squad" },
    { label: "Standings", path: "/standings" },
    { label: "Media", path: "/media" },
  ],
  club: [
    { label: "History", path: "/history" },
    { label: "Fan Zone", path: "/fan-zone" },
    { label: "Contact", path: "#" },
    { label: "Privacy Policy", path: "#" },
  ],
};

const socialLinks = [
  { Icon: Instagram, label: "Instagram", href: "#" },
  { Icon: Twitter, label: "X (Twitter)", href: "#" },
  { Icon: Youtube, label: "YouTube", href: "#" },
  { Icon: Facebook, label: "Facebook", href: "#" },
];

const Footer = () => {
  return (
    <footer className="relative bg-primary text-primary-foreground overflow-hidden">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-transparent via-secondary to-transparent" />

      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(0 0% 100%) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/images/real-madrid-crest.png"
                alt="Real Madrid C.F."
                className="w-14 h-14 object-contain drop-shadow-lg"
              />
              <div>
                <span className="font-serif text-xl font-bold tracking-wide block">Real Madrid</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground/40">Est. 1902</span>
              </div>
            </div>
            <p className="text-primary-foreground/50 text-sm leading-relaxed max-w-xs">
              The most successful club in the history of football. Hala Madrid y nada más.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map(({ Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground hover:border-secondary transition-all duration-300"
                  aria-label={label}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="font-serif text-sm font-semibold mb-5 text-secondary uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors duration-300 flex items-center gap-1"
                  >
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Club Links */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-sm font-semibold mb-5 text-secondary uppercase tracking-wider">Club</h4>
            <ul className="space-y-3">
              {footerLinks.club.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="group text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors duration-300 flex items-center gap-1"
                  >
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h4 className="font-serif text-sm font-semibold mb-5 text-secondary uppercase tracking-wider">Stay Updated</h4>
            <p className="text-sm text-primary-foreground/50 mb-4">
              Get the latest news and updates delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-2.5 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 text-sm text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-secondary/50 focus:ring-1 focus:ring-secondary/20 transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-5 py-2.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/90 transition-colors"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/30 text-xs">
              © 2026 Real Madrid C.F. Fan Platform. This is a fan-made project — not affiliated with Real Madrid C.F.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-primary-foreground/30">
              <span>Developed with</span>
              <Heart size={12} className="text-secondary fill-secondary" />
              <span>by</span>
              <span className="text-secondary font-semibold tracking-wide">Shohjaxon Narimanov</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
