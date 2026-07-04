import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Made with 🌼🌸🌿 by <span className={styles.name}>Aii</span> · Deployed on Netlify · {new Date().getFullYear()}
      </p>
      <p className={styles.sub}>Cybersecurity · Blockchain · ML · QA</p>
    </footer>
  )
}
