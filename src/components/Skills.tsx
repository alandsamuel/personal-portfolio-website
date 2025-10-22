import { Code, Server, Cloud, Database, Wrench, Workflow } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code,
    skills: ["React.js", "React Native", "TypeScript", "Redux"]
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "Java", "Flask", ".NET"]
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["Azure", "GCP", "OpenShift", "Jenkins", "GitHub Actions", "CircleCI"]
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "MySQL", "Firebase"]
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Dynatrace", "ELK Stack", "Crashlytics", "Tableau", "SonarQube"]
  },
  {
    title: "Workflow",
    icon: Workflow,
    skills: ["Agile", "TDD", "CI/CD", "Remote Collaboration"]
  }
];

const Skills = () => {
  return (
    <section className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          Core <span className="text-gradient">Skills</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,212,255,0.1)] animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <category.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-muted rounded-full text-xs font-medium text-foreground/90 hover:bg-primary/20 transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
