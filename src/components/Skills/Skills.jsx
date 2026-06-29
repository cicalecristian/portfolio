import "./Skills.css"

const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "JavaScript", "HTML", "CSS", "Responsive UI"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Spring", "Java", "OOP", "REST API"],
  },
  {
    title: "Database",
    skills: [
      "SQL",
      "PostgreSQL",
      "Relational Databases",
      "Database Design",
      "JPA / Hibernate",
    ],
  },
  {
    title: "Workflow",
    skills: ["Git", "GitHub", "Deploy", "Testing", "Clean code"],
  },
]

function Skills() {
  return (
    <section className="section section--muted skills" id="skills">
      <div className="section__inner">
        <div className="section__header">
          <p className="eyebrow">Competenze</p>
          <h2 className="section__title">
            Stack moderno per creare applicazioni complete.
          </h2>
          <p className="section__subtitle">
            Le tecnologie e gli strumenti che utilizzo per progettare e
            sviluppare applicazioni web moderne, performanti e intuitive.
          </p>
        </div>

        <div className="skills__grid">
          {skillGroups.map((group) => (
            <article className="skills__group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
