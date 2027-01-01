import type { Project } from "@/data/site";

const Chevron = () => (
  <svg className="chevron" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 5l7 7-7 7" />
  </svg>
);

/** A project that opens in place. `<details>` handles the click, the keyboard and the open state. */
const ProjectRow = ({ project }: { project: Project }) => {
  const { title, client, year, tech, problem, solution, summary, images = [], links, note } = project;
  return (
    <details className="project">
      <summary className="project-row">
        <Chevron />
        <h3 className="text-project font-bold">{title}</h3>
        <span className="text-ui text-soft">
          <span className="block">{client}, {year}</span>
          {tech.join(", ")}
        </span>
        <span className="project-text">
          <span className="mb-1 block text-ui text-soft">Problem</span>
          {problem}
        </span>
        <span className="project-text">
          <span className="mb-1 block text-ui text-soft">What I did</span>
          {solution}
        </span>
      </summary>
      <div className="project-panel">
        <div className={images.length ? "" : "project-text-wide"}>
          <p>{summary}</p>
          {note && <p className="mt-3 text-soft">{note}</p>}
          {links && (
            <ul className="mt-5 flex flex-wrap gap-3">
              {links.map(({ label, href }) => (
                <li key={href}><a href={href} className="button">{label}</a></li>
              ))}
            </ul>
          )}
        </div>
        {images.length > 0 && (
          <div
            className={images.length > 1 ? "project-images project-strip" : "project-images"}
            {...(images.length > 1 && { role: "group", "aria-label": `${title} screens`, tabIndex: 0 })}
          >
            {images.map(({ src, alt, width, height }) => (
              <img key={src} src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
            ))}
          </div>
        )}
      </div>
    </details>
  );
};

export default ProjectRow;
