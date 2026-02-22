import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border/30">
      <div className="container mx-auto px-4">
        <div className="text-center text-sm text-muted-foreground space-y-2">
          <p>© {new Date().getFullYear()} Sabine Holland – Kinesiologie / Life Coach</p>
          <p>Hofheim am Taunus</p>
          <div className="flex items-center justify-center gap-4 pt-1">
            <Link to="/impressum" className="hover:text-primary transition-colors">
              Impressum
            </Link>
            <span>·</span>
            <Link to="/datenschutz" className="hover:text-primary transition-colors">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
