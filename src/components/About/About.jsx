import "./About.css"

const highlights = [
  {
    value: "Front-end",
    label: "Interfacce responsive, accessibili e curate nei dettagli.",
  },
  {
    value: "Back-end",
    label: "API, autenticazione, logica dati e integrazioni esterne.",
  },
  {
    value: "Delivery",
    label: "Git, deploy, testing e attenzione alla manutenzione del codice.",
  },
]

function About() {
  return (
    <section className="section about" id="about">
      <div className="section__inner about__grid">
        <div className="section__header">
          <p className="eyebrow">Chi sono</p>
          <h2 className="section__title">
            Un profilo full-stack con mentalità di prodotto.
          </h2>
        </div>

        <div className="about__copy">
          <p>
            Mi piace costruire esperienze web complete: parto dai bisogni
            dell'utente, progetto una struttura chiara e porto tutto fino a un
            back-end solido, documentato e pronto per crescere.
          </p>
          <p>
            Nel portfolio trovi progetti personali pensati per mostrare flussi
            reali: dashboard, e-commerce, API, community e strumenti di lavoro
            per sviluppatori.
          </p>
        </div>

        <div className="about__highlights">
          {highlights.map((item) => (
            <article className="about__highlight" key={item.value}>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
