const socials = [
  { label: "GitHub", href: "https://github.com/ankitpatel", icon: "GH" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ankitpatel", icon: "LI" },
  { label: "Toptal", href: "https://www.toptal.com/developers/resume/ankit-patel1", icon: "T" },
  { label: "Email", href: "mailto:hello@ankitpatel.dev", icon: "✉" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
        <p className="text-indigo-200 text-lg mb-10 max-w-xl mx-auto">
          I&apos;m always open to new opportunities, collaborations, or just a friendly chat.
          Feel free to reach out!
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors font-medium"
            >
              <span className="text-sm font-bold opacity-70">{s.icon}</span>
              {s.label}
            </a>
          ))}
        </div>
        <a
          href="mailto:hello@ankitpatel.dev"
          className="inline-block px-10 py-4 rounded-full bg-white text-indigo-700 font-bold text-lg hover:bg-indigo-50 transition-colors shadow-xl"
        >
          Say Hello ✉
        </a>
      </div>
    </section>
  );
}
