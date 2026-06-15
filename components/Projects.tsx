const projects = [
  {
    title: "ELEMENT — Financial Crimes Compliance Platform",
    description:
      "AI-powered KYC, AML, Anti-Fraud, Watchlist Screening & Transaction Monitoring platform for enterprise banks. Built BPMN 2.0 compliance workflows, 30+ REST APIs, Python AI/ML pipelines for risk scoring, and Angular dashboards.",
    tags: ["Java 8", "Python", "Spring Boot", "BPMN 2.0", "AWS Lambda", "Angular 10", "MySQL"],
    company: "Blackswan Technologies · 2022–Present",
  },
  {
    title: "Hopp — Carpooling Platform",
    description:
      "Full ride-booking platform with driver verification, Stripe-integrated payments, and real-time in-app group & direct chat via WebSocket. PCI-compliant payment flows validated with QA team.",
    tags: ["Java 8", "Spring Boot", "WebSocket", "Stripe", "MySQL", "Angular 8", "AWS S3"],
    company: "Kunj Service Pvt Ltd · 2020–2021",
  },
  {
    title: "Pbot — State Government Chatbot",
    description:
      "Production chatbot serving real citizens for a state government, built with Rivescript middleware and agent-handoff UI. Deployed and maintained at scale in a live government environment.",
    tags: ["Java", "Spring Boot", "Rivescript", "Angular 2+", "MySQL"],
    company: "Protocolzone Pvt Ltd · 2018–2019",
  },
  {
    title: "HR Management Portal",
    description:
      "Centralised HR portal supporting employee, HR, recruiter, and admin roles. Included leave management, timesheets, asset tracking, recruitment workflows, and complex payroll calculation APIs.",
    tags: ["Java 8", "Spring Boot", "MongoDB", "MapStruct", "AWS S3"],
    company: "Vedity Software · 2021–2022",
  },
  {
    title: "One Family Vault — Co-Parenting App",
    description:
      "Child co-parenting app with child management APIs, role-based group messaging, and Angular admin module. Collaborated with mobile team for API integration.",
    tags: ["Java 8", "Spring Boot", "WebSocket", "MySQL", "Angular 8"],
    company: "Kunj Service Pvt Ltd · 2020–2021",
  },
  {
    title: "Group Micro-Finance Banking System",
    description:
      "Built from scratch: share accumulation, loan disbursement with interest calculation, and annual payout logic. Delivered an Android app for field agents to manage members and transactions offline.",
    tags: ["Java 7", "Spring Boot", "MySQL", "Android"],
    company: "Freelancing · 2017–2018",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Projects</h2>
          <p className="text-gray-600 text-lg">7 shipped products across 6+ industries over 8 years</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group border border-gray-200 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-50 transition-all"
            >
              <p className="text-xs text-indigo-500 font-medium mb-2">{project.company}</p>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
