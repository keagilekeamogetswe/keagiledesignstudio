import Link from "next/link";
import { ArrowUp } from "lucide-react";
import Brand from "./brand";
import { instagram, youtube } from "./studio-content";

export default function StudioFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Brand />
        <nav aria-label="Footer">
          <Link href="/work">Work</Link>
          <Link href="/studio">Studio</Link>
          <Link href="/services">Services</Link>
          <Link href="/studio#press">Press & film</Link>
          <Link href="/enquire">Enquire</Link>
        </nav>
        <Link href="#main-content" className="round" aria-label="Back to top"><ArrowUp size={18} /></Link>
      </div>
      <div className="footer-meta">
        <span>© Keagile Design Studio</span>
        <a href={instagram}>Instagram ↗</a><a href={youtube}>YouTube ↗</a>
      </div>
    </footer>
  );
}
