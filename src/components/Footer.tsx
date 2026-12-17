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
              Institutional quant math + Indian NSE/BSE microstructure.
              <br />
              Deterministic 4-Stage Gate under a unified SKILL.md harness.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <span>HARNESS</span>
              <Link to="/">Gatekeeper Scorecard</Link>
              <Link to="/product">4-Stage Gate</Link>
              <Link to="/how-it-works">Multi-Horizon</Link>
            </div>
            <div>
              <span>PROJECT</span>
              <Link to="/about">Methodology</Link>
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
          <span>© {new Date().getFullYear()} AlgoXAI</span>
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
