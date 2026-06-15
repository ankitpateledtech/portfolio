const jobs = [
  {
    role: "Senior Software Engineer",
    company: "Blackswan Technologies",
    period: "Sep 2022 – Present",
    bullets: [
      "Led backend of ELEMENT, an AI-powered fintech compliance platform (KYC, AML, Anti-Fraud, Transaction Monitoring)",
      "Built Python data pipelines feeding AI/ML risk-scoring models",
      "Architected BPMN 2.0 compliance workflows with Activiti engine",
      "Designed 30+ RESTful APIs integrating AWS Lambda & S3",
      "Built Angular 10 UI for risk-analyst dashboards; maintained Azure Pipelines CI/CD",
    ],
    stack: "Java 8 · Python · Spring Boot · BPMN 2.0 · AWS · Angular 10 · MySQL",
  },
  {
    role: "Senior Software Engineer",
    company: "Epam Anywhere",
    period: "Jun 2022 – Aug 2022",
    bullets: [
      "Advanced AWS training: serverless architecture, Lambda, API Gateway, DynamoDB, CloudFormation",
      "Architected scalable microservice blueprints for client engagements",
    ],
    stack: "AWS Lambda · S3 · API Gateway · DynamoDB · CloudFormation",
  },
  {
    role: "Software Engineer",
    company: "Vedity Software Pvt Ltd",
    period: "Dec 2021 – May 2022",
    bullets: [
      "Built centralised HR portal with leave management, timesheets, asset tracking, and recruitment workflows",
      "Developed Salary & Reports APIs with complex payroll logic",
    ],
    stack: "Java 8 · Spring Boot · MongoDB · MapStruct · AWS S3",
  },
  {
    role: "Software Engineer",
    company: "Kunj Service Pvt Ltd",
    period: "Mar 2020 – Nov 2021",
    bullets: [
      "Built Hopp carpooling platform with Stripe payments and real-time WebSocket chat",
      "Delivered WebSocket group-chat module for Lay Pay e-commerce marketplace",
      "Developed One Family Vault co-parenting app with role-based messaging",
    ],
    stack: "Java 8 · Spring Boot · WebSocket · Stripe · MySQL · Angular 8",
  },
  {
    role: "Software Engineer",
    company: "Protocolzone Pvt Ltd",
    period: "Mar 2018 – Jun 2019",
    bullets: [
      "Built G Account Management billing & inventory system on Cassandra",
      "Delivered Pbot, a state government chatbot with Rivescript & agent-handoff UI",
      "Shipped BetrBets horse racing app with Firebase auth and Firestore real-time sync",
    ],
    stack: "Java · Spring Boot · Cassandra · Firebase · Rivescript · Angular 2+ · Ionic",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Experience</h2>
          <p className="text-gray-600 text-lg">8+ years across enterprise and startup environments</p>
        </div>
        <div className="relative border-l-2 border-indigo-200 pl-8 space-y-12">
          {jobs.map((job) => (
            <div key={job.company + job.period} className="relative">
              <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow" />
              <div className="flex flex-wrap items-baseline gap-x-3 mb-1">
                <h3 className="text-lg font-bold text-gray-900">{job.role}</h3>
                <span className="text-indigo-600 font-semibold">{job.company}</span>
                <span className="text-gray-400 text-sm">{job.period}</span>
              </div>
              <ul className="mt-2 space-y-1 text-gray-600 text-sm list-disc list-inside">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-gray-400 italic">{job.stack}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
