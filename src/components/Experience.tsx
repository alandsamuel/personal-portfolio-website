import { Briefcase, ArrowUpRight } from "lucide-react";


const experiences = [
  {
    title: "Senior Fullstack Developer",
    company: "Self-Employed, Remote",
    period: "December 2024 - Present",
    description: [
      "Engineered an end-to-end integration between internal systems and Monday CRM using TypeScript, Azure Functions, and Azure Data Factory",
      "Enabled real-time visibility of solar panel rental data across sales and operations teams",
      "Improved asset tracking accuracy for device location, usage status, and condition"
    ],
    tech: "TypeScript, Azure, Express, MySQL"
  },
  {
    title: "Business Architecture Senior Analyst",
    company: "Accenture, Jakarta, Indonesia",
    period: "December 2023 - November 2024",
    description: [
      "Optimized Data Quality Dashboard APIs, achieving 90% faster load times through React.js built scorecard",
      "Developed query pipeline to extract chatbot message data, integrating with Tableau for actionable AI insights",
      "Provided comprehensive production support, reducing incident resolution time and minimizing downtime",
      "Collaborated with clients to understand user requirements and translate them into scalable, practical solutions that improved workflow efficiency"
    ],
    tech: "Flask, Java, React.js"
  },
  {
    title: "Technical Lead",
    company: "PT Bank SMBC Indonesia (formerly PT Bank BTPN)",
    period: "April 2022 - December 2023",
    description: [
      "Led cross-functional team of 9 (6 developers, 3 QA) to deliver React.js Microfrontend for Touchbiz Web",
      "Facilitated architecture decisions, code reviews, and deployment best practices",
      "Integrated Crashlytics for real-time stability monitoring and AppsFlyer for marketing analytics",
      "Mentored junior engineers, fostering a high-performing, collaborative team culture"
    ],
    tech: "React.js, React Native, Node.js, MongoDB, Firebase, Redux, GraphQL, OpenShift"
  },
  {
    title: "Fullstack Engineer",
    company: "PT Bank SMBC Indonesia (formerly PT Bank BTPN)",
    period: "March 2021 - April 2022",
    description: [
      "Built key Touchbiz SME banking features using JavaScript, ReactJS, and React Native in Agile, TDD-driven environment",
      "Implemented merge train parallel deployments and React Native Bridging to address security findings",
      "Automated iOS/Android QA pipelines via Jenkins, achieving 100% test coverage across 20+ repositories",
      "Resolved critical vulnerabilities uncovered in penetration testing"
    ],
    tech: "React.js, React Native, Node.js, MongoDB, Firebase, Redux, GraphQL, OpenShift, Jenkins"
  },
  {
    title: "Creative Hacknology Intensive Program (CHIP#5) Trainee",
    company: "PT Bank SMBC Indonesia (formerly PT Bank BTPN)",
    period: "March 2020 - March 2021",
    description: [
      "Completed 3-month intensive IT Management Trainee program with hands-on JavaScript full-stack development training",
      "Developed technical depth through structured modules on TDD, pair programming, and leadership",
      "Applied skills during 9-month on-the-job training, contributing to real-world projects"
    ],
    tech: "Spring Boot, SQL, React.js"
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          Work <span className="text-gradient">Experience</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div 
                  className={`flex flex-col md:flex-row gap-8 'md:flex-row'`}
                >
                  {/* Content */}
                  <div className={`flex-1 md:text-left ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}>
                    <div className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,212,255,0.1)]">
                      <div className="flex items-start gap-3 mb-3">
                        <Briefcase className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-1">{exp.title}</h3>
                          <p className="text-primary font-medium">{exp.company}</p> 
                          <p className="text-sm text-muted-foreground mb-4">{exp.period}</p>
                        </div>
                      </div>
                      
                      <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                        {exp.description.map((desc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-border">
                        <p className="text-xs text-muted-foreground">
                          <span className="font-semibold text-primary">Tech:</span> {exp.tech}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  {index != 0 ? <div className="absolute left-0 md:left-1/2 top-2 w-4 h-4 bg-primary rounded-full border-4 border-background md:-translate-x-1/2" /> : ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
