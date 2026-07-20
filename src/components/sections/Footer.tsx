import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-[#94A3B8] py-10 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
        <div className="text-xl font-bold text-white tracking-wide">WA</div>

        <nav className="flex flex-wrap justify-center gap-6 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#2563EB] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex gap-5">
          <a
            href="https://github.com/NewbieSoftwarePro"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-[#2563EB] transition-colors"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/wajihaaslam/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-[#2563EB] transition-colors"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href="mailto:wajihaaslama@gmail.com"
            aria-label="Email"
            className="hover:text-[#2563EB] transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>

        <p className="text-xs text-[#64748B] text-center">
          © 2026 Wajiha Aslam. Built with Next.js, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}