const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce application with real-time inventory, Stripe payments, and an admin dashboard.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    demo: "#",
    code: "#",
  },
  {
    title: "Task Management App",
    description:
      "Collaborative project management tool with drag-and-drop boards, real-time updates, and team collaboration.",
    tags: ["React", "Node.js", "MongoDB", "Socket.io"],
    demo: "#",
    code: "#",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Data visualization dashboard for business metrics with interactive charts and automated reporting.",
    tags: ["Vue.js", "Python", "Django", "Chart.js"],
    demo: "#",
    code: "#",
  },
  {
    title: "API Gateway Service",
    description:
      "Scalable API gateway with rate limiting, authentication, and request routing for microservices.",
    tags: ["Node.js", "Redis", "Docker", "AWS"],
    demo: "#",
    code: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Projects</h2>
          <p className="text-gray-600 text-lg">Some things I&apos;ve built</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group border border-gray-200 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-50 transition-all"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={project.demo} className="text-sm font-semibold text-indigo-600 hover:underline">
                  Live Demo ↗
                </a>
                <a href={project.code} className="text-sm font-semibold text-gray-600 hover:underline">
                  Source Code ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
