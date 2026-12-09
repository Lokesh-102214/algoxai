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
              A clearer way to think in algorithms.
              <br />
              Open source. Observable by design.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <span>PLATFORM</span>
              <Link to="/visualizations">Visualizer lab</Link>
              <Link to="/learning-hub">Learning hub</Link>
              <Link to="/practice">Practice library</Link>
              <Link to="/ai">AI tutor</Link>
            </div>
            <div>
              <span>RESOURCES</span>
              <Link to="/product">The platform</Link>
              <Link to="/how-it-works">How it works</Link>
              <Link to="/calendar">Contests</Link>
              <Link to="/productivity">Productivity</Link>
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
              <Link to="/community">Community</Link>
              <Link to="/about">About us</Link>
              <Link to="/contact">Get in touch</Link>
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
