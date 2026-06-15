export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">About Me</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            I&apos;m a <strong>Senior Software Engineer</strong> with a passion for building clean,
            performant, and scalable web applications. I love working across the full stack —
            from designing elegant APIs to crafting pixel-perfect UIs.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            I&apos;m a vetted <strong>Toptal developer</strong>, which means I&apos;ve passed their
            rigorous screening process and work with top companies worldwide. Always looking for
            new challenges and opportunities to make an impact.
          </p>
          <a
            href="https://www.toptal.com/developers/resume/ankit-patel1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:underline"
          >
            View Toptal Profile ↗
          </a>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {[
            { label: "Years of Experience", value: "5+" },
            { label: "Projects Completed", value: "30+" },
            { label: "Happy Clients", value: "20+" },
            { label: "Technologies", value: "15+" },
          ].map((stat) => (
            <div key={stat.label} className="bg-indigo-50 rounded-2xl p-6 text-center">
              <div className="text-4xl font-extrabold text-indigo-600 mb-2">{stat.value}</div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
