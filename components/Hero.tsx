export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-16">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Open to Senior / Lead roles · Remote &amp; On-site
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-4">
          Hi, I&apos;m{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            Ankit Patel
          </span>
        </h1>
        <p className="text-xl md:text-2xl font-semibold text-gray-700 mb-4">
          Senior Software Engineer · Java &amp; Python Developer
        </p>
        <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto">
          8+ years building scalable enterprise applications across fintech, e-commerce,
          transport, government, and HR sectors.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            View My Work
          </a>
          <a
            href="https://www.toptal.com/developers/resume/ankit-patel1"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-full border-2 border-indigo-600 text-indigo-600 font-semibold hover:bg-indigo-50 transition-colors"
          >
            Toptal Profile ↗
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-full border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
