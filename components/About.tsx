export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">About Me</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            I&apos;m a <strong>Senior Software Engineer</strong> with 8+ years of experience designing
            and delivering scalable enterprise applications. My core expertise is in{" "}
            <strong>Java / Spring Boot microservices</strong> combined with{" "}
            <strong>Python</strong> for data-heavy and AI/ML workflows.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            I&apos;ve shipped production systems across <strong>6+ industries</strong> — fintech,
            e-commerce, transport, government, HR, and micro-banking — including an AI-powered
            financial crimes compliance platform for enterprise banks.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            I&apos;m a <strong>vetted Toptal developer</strong> and open to Senior / Lead roles
            both remote and on-site.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.toptal.com/developers/resume/ankit-patel1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:underline"
            >
              Toptal Profile ↗
            </a>
            <span className="text-gray-300">|</span>
            <a
              href="https://linkedin.com/in/ankit-patel-245983b1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:underline"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {[
            { label: "Years of Experience", value: "8+" },
            { label: "Products Shipped", value: "7+" },
            { label: "Industries Covered", value: "6+" },
            { label: "APIs Designed", value: "30+" },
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
