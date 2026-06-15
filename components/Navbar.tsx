"use client";
import { useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="text-lg font-bold tracking-tight text-indigo-600">
          Ankit Patel
        </a>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-indigo-600 transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href="https://www.toptal.com/developers/resume/ankit-patel1"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-4 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            Toptal Profile
          </a>
        </div>
        <button
          className="md:hidden p-2 rounded text-gray-600"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-100 px-6 py-4 flex flex-col gap-4 text-sm font-medium text-gray-600 bg-white">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="hover:text-indigo-600">
              {l.label}
            </a>
          ))}
          <a
            href="https://www.toptal.com/developers/resume/ankit-patel1"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-indigo-600 text-white text-center hover:bg-indigo-700"
          >
            Toptal Profile
          </a>
        </div>
      )}
    </nav>
  );
}
