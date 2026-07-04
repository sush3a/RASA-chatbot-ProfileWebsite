import styles from './Navbar.module.css'

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Certifications', 'Contact']

export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={styles.nav}>
      <a href="#home" className={styles.logo}>
        aii<span>.</span>
      </a>
      <ul className={styles.links}>
        {links.map((l) => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`}>{l}</a>
          </li>
        ))}
      </ul>
      <button className={styles.cta} onClick={() => scrollTo('contact')}>
        Hire Me 🌸
      </button>
    </nav>
  )
}
