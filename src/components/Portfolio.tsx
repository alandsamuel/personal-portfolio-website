import { ExternalLink } from "lucide-react";
import touchbizPreview from "@/assets/touchbiz-preview.png";

const projects = [
  {
    title: "TouchBiz - SME & Business Banking Platform",
    company: "SMBC Indonesia",
    description: "A comprehensive digital banking platform for SMEs and business customers offering mobile and web access, combining core business banking operations with features tailored for complex business needs.",
    image: touchbizPreview,
    contributions: [
      "Led development of user management features for corporate account users including multi-user roles, permissions, approval matrix, and access controls",
      "Led development of account information features including account overview, deposit overview, loan overview, transaction history and account settings",
      "Led development of feature called maxcash, allowing customer to experience higher interest rates by moving user funds to higher-yield accounts every weekend and holiday",
      "Led development of notification services for transaction alerts, promotional messages, and system updates",
      "Led development of TouchBiz Web Microfrontend using React.js and Single-SPA architecture",
      "Developed TouchBiz Loan Feature, Time Deposit Feature and Integrating internal APIs using Express.js backend services",
      "Responsible for any pentest findings remediation for TouchBiz Mobile and TouchBiz Web",
      "Collaborated with UI/UX designers to implement shared design language across web & mobile platforms",
      "Handled CI/CD development for multi-train deployment"
    ],
    tech: ["React.js", "React Native", "Node.js", "PostgreSQL", "Docker", "GraphQL"],
    links: [
      { label: "Android App", url: "https://play.google.com/store/apps/details?id=com.btpn.touchbiz" },
      { label: "iOS App", url: "https://apps.apple.com/id/app/touchbiz/id1573533268" },
      { label: "Web App", url: "https://touchbiz.smbci.com/" }
    ]
  },
  {
    title: "Jaztip - Social Chat-Commerce Platform",
    company: "Client Project",
    description: "The first social chat-commerce application in Indonesia that connects sellers and buyers through the chat application of your choice, revolutionizing e-commerce interactions.",
    image: null,
    contributions: [
      "Created responsive web and mobile interfaces for optimal user experience"
    ],
    tech: ["React.js", "Node.js", "MongoDB", "REST API"],
    links: [
      { label: "iOS App", url: "https://apps.apple.com/id/app/jaztip-jasa-titip/id1445353917" }
    ]
  },
  {
    title: "CRM Integration Platform",
    company: "Client Project",
    description: "Seamless integration between internal CRM and Monday CRM to improve project and asset tracking, ensuring data consistency and reducing manual updates.",
    image: null,
    contributions: [
      "Designed and implemented synchronization pipeline between internal CRM and Monday CRM",
      "Created webhooks and scheduled functions to track changes in both systems",
      "Ensured bidirectional data flow for real-time updates across platforms",
      "Deployed integration services on Azure Function Apps for scalability and monitoring"
    ],
    tech: ["Node.js", "Azure Functions", "Azure SQL", "Monday GraphQL API", "Application Insights"],
    link: null
  }
];

const Portfolio = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          Featured <span className="text-gradient">Projects</span>
        </h2>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`grid grid-cols-1 ${project.image ? 'lg:grid-cols-2' : 'lg:grid-cols-1'} gap-8 items-start`}>
                {/* Project Image */}
                {project.image && (
                  <div className="order-2 lg:order-2">
                    <div className="relative overflow-hidden rounded-xl border border-border bg-card">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                )}

                {/* Project Details */}
                <div className={`order-1 ${project.image ? 'lg:order-1' : ''}`}>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-primary font-medium">{project.company}</p>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    {/* Contributions */}
                    <div>
                      <h4 className="text-sm font-semibold mb-3 text-foreground">Key Contributions:</h4>
                      <ul className="space-y-2">
                        {project.contributions.map((contribution, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-primary mt-1">▸</span>
                            <span>{contribution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    <div>
                      <h4 className="text-sm font-semibold mb-3 text-foreground">Technologies:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-secondary/50 border border-border rounded-lg text-xs font-medium hover:border-primary hover:bg-primary/10 transition-all duration-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    {project.links && project.links.length > 0 && (
                      <div className="flex flex-wrap gap-3 pt-2">
                        {project.links.map((link, linkIndex) => (
                          <a
                            key={linkIndex}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                          >
                            <ExternalLink className="w-4 h-4" />
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Divider */}
              {index < projects.length - 1 && (
                <div className="mt-16 border-t border-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
