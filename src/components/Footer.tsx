import { Link } from "react-router-dom";
import { ArrowUpRight, Github } from "lucide-react";
import { Brand } from "./Header";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-top">
          <div>
            <Brand />
            <p>
              Apni bhasha mein code karo — kisi bhi model ke saath.
              <br />
              Open-source Hinglish-first coding harness.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <span>HARNESS</span>
              <Link to="/">Overview</Link>
              <Link to="/product">Capabilities</Link>
              <Link to="/how-it-works">How it works</Link>
            </div>
            <div>
              <span>PROJECT</span>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/auth">Sign in</Link>
            </div>
            <div>
              <span>CONNECT</span>
              <a
                href="https://github.com/Lokesh-102214/algoxai"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight size={12} />
              </a>
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ManasCode</span>
          <span className="footer-open">
            <Github size={13} /> Built in the open.
          </span>
          <div>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
