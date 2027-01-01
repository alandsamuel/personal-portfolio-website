import Layout from "@/components/Layout";
import ProjectRow from "@/components/ProjectRow";
import { alsoBuilt, experience, highlights, impact, projects, site, stack } from "@/data/site";

const Intro = () => (
  <section className="shell pb-16 pt-12 md:pb-20 md:pt-20">
    <h1 className="max-w-[30ch] text-display font-bold">{site.headline}</h1>
    <ul className="mt-10 grid gap-8 md:mt-12 md:grid-cols-3">
      {highlights.map(({ value, text }) => (
        <li key={value}>
          <span className="block text-stat font-bold text-accent">{value}</span>
          <span className="mt-2 block max-w-[27ch] text-soft">{text}</span>
        </li>
      ))}
    </ul>
  </section>
);

const ImpactSection = () => (
  <section id="impact" className="shell pb-20 md:pb-32">
    <h2 className="mb-8 text-title font-bold md:mb-10">What changed</h2>
    <ul>
      {impact.map(({ benefit, company, change, proof, link }) => (
        <li key={benefit} className="grid gap-x-10 gap-y-4 border-t border-line py-7 md:grid-cols-3">
          <div>
            <h3 className="text-lead font-bold">{benefit}</h3>
            <p className="mt-1 text-ui text-soft">{company}</p>
          </div>
          <p>{change}</p>
          <div>
            <p className="mb-1 text-ui text-soft">Proof</p>
            <p>{proof}</p>
            {link && <a href={link.href} className="link mt-1 inline-block py-1 font-semibold underline">{link.label}</a>}
          </div>
        </li>
      ))}
    </ul>
  </section>
);

const Work = () => (
  <section id="work" className="shell" aria-labelledby="work-title">
    <h2 id="work-title" className="mb-8 text-title font-bold md:mb-10">Work</h2>
    {projects.map((project) => <ProjectRow key={project.title} project={project} />)}
    <p className="border-t border-line pt-8 text-soft">
      Also built: {alsoBuilt.title}, {alsoBuilt.text}
    </p>
  </section>
);

/** Roles in a row at the same company share one heading. */
const experienceGroups = experience.reduce<{ company: string; roles: typeof experience }[]>((groups, role) => {
  const last = groups[groups.length - 1];
  if (last?.company === role.company) last.roles.push(role);
  else groups.push({ company: role.company, roles: [role] });
  return groups;
}, []);

const Experience = () => (
  <section id="experience" className="shell pt-20 md:pt-32">
    <h2 className="mb-8 text-title font-bold md:mb-10">Experience</h2>
    <ol>
      {experienceGroups.map(({ company, roles }) => (
        <li key={company} className="grid gap-x-10 gap-y-4 border-t border-line py-7 md:grid-cols-3">
          <h3 className="text-lead font-bold">{company}</h3>
          <ol className="space-y-6 md:col-span-2">
            {roles.map(({ period, title, text }) => (
              <li key={period} className="grid gap-x-10 gap-y-1 md:grid-cols-2">
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-ui text-soft">{period}</p>
                </div>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  </section>
);

const Tools = () => (
  <section className="shell pt-20 md:pt-32">
    <h2 className="mb-8 text-title font-bold md:mb-10">Tools</h2>
    <dl>
      {stack.map(({ label, items }) => (
        <div key={label} className="grid gap-x-10 gap-y-1 border-t border-line py-4 md:grid-cols-3">
          <dt className="text-soft">{label}</dt>
          <dd className="font-semibold md:col-span-2">{items}</dd>
        </div>
      ))}
    </dl>
  </section>
);

const Home = () => (
  <Layout>
    <Intro />
    <ImpactSection />
    <Work />
    <Experience />
    <Tools />
  </Layout>
);

export default Home;
