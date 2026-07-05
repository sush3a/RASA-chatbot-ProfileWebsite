import styles from './Navbar.module.css'

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Certifications', 'Contact']

export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={styles.nav}>
      {/* Logo Image - Update src to your logo path */}
      <a href="#home" className={styles.logo}>
        <img 
          src="/logo.png" 
          alt="Aii Logo" 
          className={styles.logoImg}
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'flex'
          }}
        />
        {/* Fallback text logo if image fails to load */}
        <span className={styles.fallbackLogo}>Aii<span>.</span></span>
      </a>

      <ul className={styles.links}>
        {links.map((l) => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} className={styles.link}>
              <span className={styles.linkText}>{l}</span>
              {/* Decorative bubble that appears on hover */}
              <span className={styles.hoverBubble}></span>
              {/* Tiny floating dots for extra whimsy */}
              <span className={styles.sparkle}></span>
              <span className={styles.sparkle2}></span>
            </a>
          </li>
        ))}
      </ul>

      <button className={styles.cta} onClick={() => scrollTo('contact')}>
        Hire Me 🌸
      </button>
    </nav>
  )
}