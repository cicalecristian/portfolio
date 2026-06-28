import "./Hero.css"
import FullStack from "../../assets/full-stack-workspace.png"

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__content">
        <p className="hero__kicker">Portfolio Full-Stack Developer</p>
        <h1>
          Creo prodotti web completi, dal design dell'interfaccia alle API.
        </h1>
        <p className="hero__lead">
          Sono Cristian, sviluppo applicazioni front-end, servizi back-end e
          database pensati per essere chiari, scalabili e piacevoli da usare.
        </p>

        <div className="button-row">
          <a className="button button--primary" href="#projects">
            Guarda i progetti
          </a>
          <a className="button button--ghost" href="#contact">
            Contattami
          </a>
        </div>

        <dl className="hero__stats" aria-label="Statistiche portfolio">
          <div>
            <dt>5</dt>
            <dd>Progetti personali</dd>
          </div>
          <div>
            <dt>React</dt>
            <dd>Front-end moderno</dd>
          </div>
          <div>
            <dt>Spring</dt>
            <dd>Back-end e database</dd>
          </div>
        </dl>
      </div>

      <div className="hero__visual" aria-label="Workspace full-stack">
        <img
          src={FullStack}
          alt="Scrivania digitale con dashboard, codice e servizi backend"
        />
      </div>
    </section>
  )
}

export default Hero
