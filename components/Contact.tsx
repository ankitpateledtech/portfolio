const socials = [
  {
    label: "Email",
    href: "mailto:patelaku17@gmail.com",
    icon: "✉",
    sub: "patelaku17@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/ankit-patel-245983b1",
    icon: "in",
    sub: "ankit-patel-245983b1",
  },
  {
    label: "Toptal",
    href: "https://www.toptal.com/developers/resume/ankit-patel1",
    icon: "T",
    sub: "Vetted Toptal Developer",
  },
  {
    label: "Phone",
    href: "tel:+917698455285",
    icon: "☎",
    sub: "+91 7698455285",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
        <p className="text-indigo-200 text-lg mb-12 max-w-xl mx-auto">
          I&apos;m open to Senior / Lead roles — remote or on-site. Feel free to reach out via
          any channel below.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") || s.href.startsWith("tel") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors"
            >
              <span className="text-2xl">{s.icon}</span>
              <span className="font-semibold">{s.label}</span>
              <span className="text-indigo-200 text-xs">{s.sub}</span>
            </a>
          ))}
        </div>
        <a
          href="mailto:patelaku17@gmail.com"
          className="inline-block px-10 py-4 rounded-full bg-white text-indigo-700 font-bold text-lg hover:bg-indigo-50 transition-colors shadow-xl"
        >
          Say Hello ✉
        </a>
      </div>
    </section>
  );
}
