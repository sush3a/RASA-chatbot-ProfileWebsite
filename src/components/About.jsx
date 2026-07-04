import styles from './About.module.css'

const stats = [
  { num: '4+', label: 'Domains Mastered', color: 'var(--pink-dark)' },
  { num: '10+', label: 'Projects Completed', color: 'var(--yellow-dark)' },
  { num: '3+', label: 'Certifications', color: 'var(--green-dark)' },
  { num: '∞', label: 'Coffee Consumed ☕', color: 'var(--pink-dark)' },
]

const tags = ['🔐 Cybersecurity', '⛓ Blockchain', '🤖 Machine Learning', '🧪 QA Testing', '☁ AWS Cloud']

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}></p>
        <h2 className={styles.title}>About Me 🌿</h2>
        <div className={`${styles.grid} fade-in`}>
          <div className={styles.card}>
            <h3>Hey, I'm Aii!</h3>
            <p>
            DevOps engineer in the making with a strong cybersecurity foundation and hands-on experience in AI chatbot testing, software development and cloud integration. 
            </p>
            <p style={{ marginTop: '0.8rem' }}>
            Experienced with AWS cloud environments and Linux systems, focused on building secure, reliable, and automated infrastructure. Passionate about integrating security into development workflows (DevSecOps), with growing expertise in CI/CD pipelines, containerization, and infrastructure automation.
            </p>
            <div className={styles.tags}>
              {tags.map((t) => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
          </div>
          <div className={styles.statsGrid}>
            {stats.map((s) => (
              <div key={s.label} className={styles.statCard}>
                <div className={styles.statNum} style={{ color: s.color }}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
