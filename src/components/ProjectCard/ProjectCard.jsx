import "./ProjectCard.css"

const accents = ["#2f7d66", "#315f9c", "#d7664f", "#d4a536", "#4f6f75"]

function ProjectAction({ href, label }) {
  const validHref = href && href !== "#"

  if (!validHref) {
    return (
      <span className="project-card__action project-card__action--disabled">
        {label}
      </span>
    )
  }

  return (
    <a
      className="project-card__action"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      {label}
    </a>
  )
}

function ProjectCard({ project, index }) {
  return (
    <article
      className="project-card"
      style={{ "--project-accent": accents[index] }}
    >
      <img
        className="project-card__image"
        src={project.image}
        alt={project.title}
      />

      <div className="project-card__body">
        <p className="project-card__category">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <ul
          className="project-card__tech"
          aria-label={`Tecnologie usate in ${project.title}`}
        >
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-card__actions">
          <ProjectAction href={project.codeUrl} label="Codice" />
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
