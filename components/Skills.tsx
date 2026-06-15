const skills = [
  {
    category: "Languages",
    items: ["Java 8 / 11 / 17", "Python", "TypeScript", "SQL"],
  },
  {
    category: "Backend",
    items: ["Spring Boot", "Spring Data JPA", "Spring Security", "Microservices", "REST APIs", "Kafka", "BPMN 2.0 (Activiti)"],
  },
  {
    category: "Frontend",
    items: ["Angular 2–11", "TypeScript", "Ionic Framework", "PrimeNG"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS (S3, Lambda, API Gateway)", "Docker", "Kubernetes", "Jenkins", "Azure Pipelines", "CI/CD"],
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB", "Cassandra", "Firebase", "Firestore"],
  },
  {
    category: "Auth & Payments",
    items: ["JWT", "OAuth2", "Spring Security", "Stripe Payment Gateway"],
  },
  {
    category: "Real-time",
    items: ["WebSocket", "Group & Direct Chat", "Rivescript Chatbot"],
  },
  {
    category: "Testing & Tools",
    items: ["JUnit", "Mockito", "TDD", "Cursor", "GitHub Copilot", "Jira", "Git"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills</h2>
          <p className="text-gray-600 text-lg">Technologies I work with every day</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group) => (
            <div key={group.category} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-indigo-600 mb-4 uppercase text-xs tracking-widest">
                {group.category}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-gray-700 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
