import "./ErrorPage.css"

const ErrorPage = () => {
  return (
    <main className="error-page">
      <section className="error-page__content">
        <span className="error-page__code">404</span>
        <h1>Pagina non trovata</h1>
        <p>
          Questa pagina non sembra far parte del portfolio, oppure non è più
          disponibile.
        </p>
        <a className="error-page__button" href="/">
          Torna al portfolio
        </a>
      </section>
    </main>
  )
}

export default ErrorPage
