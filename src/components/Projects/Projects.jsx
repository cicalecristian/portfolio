import { projects } from "../../data/projects.js"
import ProjectCard from "../ProjectCard/ProjectCard.jsx"
import "./Projects.css"

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="section__inner">
        <div className="section__header">
          <p className="eyebrow">Progetti</p>
          <h2 className="section__title">
            Cinque lavori personali da raccontare bene.
          </h2>
          <p className="section__subtitle">
            Ogni progetto contiene il link demo, repository, tecnologie e una
            breve descrizione.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
