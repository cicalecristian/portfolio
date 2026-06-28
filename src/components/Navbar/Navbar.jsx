import "./Navbar.css"

const navLinks = [
  { href: "#about", label: "Chi sono" },
  { href: "#skills", label: "Competenze" },
  { href: "#projects", label: "Progetti" },
  { href: "#contact", label: "Contatti" },
]

function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar__brand" href="#" aria-label="Vai alla home">
        <span className="navbar__mark">CC</span>
        <span>
          Cristian
          <small>Full-Stack Developer</small>
        </span>
      </a>

      <nav className="navbar__links" aria-label="Navigazione principale">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
