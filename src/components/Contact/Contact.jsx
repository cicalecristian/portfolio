import "./Contact.css"

const contactLinks = [
  {
    label: "Email",
    value: "cicalecristian@gmail.com",
    href: "mailto:cicalecristian@gmail.com?subject=Contatto%20dal%20portfolio&body=Ciao%20Cristian,",
  },
  {
    label: "GitHub",
    value: "https://github.com/cicalecristian",
    href: "https://github.com/cicalecristian",
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/cristian-cicale/",
    href: "https://www.linkedin.com/in/cristian-cicale/",
  },
]

function Contact() {
  return (
    <section className="section section--muted contact" id="contact">
      <div className="section__inner contact__grid">
        <div>
          <p className="eyebrow">Contatti</p>
          <h2 className="section__title">
            Hai un progetto o una posizione full-stack?
          </h2>
          <p className="section__subtitle">
            Sono disponibile per nuove opportunità e collaborazioni. Sentiti
            libero di contattarmi tramite email o LinkedIn.
          </p>
        </div>

        <div className="contact__panel">
          {contactLinks.map((link) => (
            <a
              className="contact__link"
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{link.label}</span>
              <strong>{link.value}</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact
