import Link from "next/link";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container-shell">
        <div className="footer-top">
          <Link href="/" className="monogram gap-2">
            SS<span>.</span>
            <span className="!text-foreground text-base">{profile.name}</span>
          </Link>
          <nav aria-label="Footer">
            <ul>
              <li>
                <Link className="nav-link" href="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="nav-link" href="/#experience">
                  Experience
                </Link>
              </li>
              <li>
                <Link className="nav-link" href="/#skills">
                  Skills
                </Link>
              </li>
              <li>
                <Link className="nav-link" href="/#services">
                  Services
                </Link>
              </li>
              <li>
                <Link className="nav-link" href="/projects">
                  Projects
                </Link>
              </li>
              <li>
                <Link className="nav-link" href="/blog">
                  Blog
                </Link>
              </li>
              <li>
                <Link className="nav-link" href="/resume">
                  Résumé
                </Link>
              </li>
              <li>
                <Link className="nav-link" href="/contact">
                  Contact
                </Link>
              </li>
              <li>
                <Link className="nav-link" href="/privacy">
                  Privacy
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="actions">
          <a className="nav-link" href={profile.github}>
            GitHub
          </a>
          <a className="nav-link" href={profile.linkedin}>
            LinkedIn
          </a>
        </div>
        <small>
          © {new Date().getUTCFullYear()} {profile.name}. Full Stack Software
          Engineer · Backend &amp; IAM.
        </small>
      </div>
    </footer>
  );
}
