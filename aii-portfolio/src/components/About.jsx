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
              A fresh cybersecurity graduate with a passion for making tech safer, smarter, and more
              trustworthy. I've dipped my hands into blockchain development, ML on AWS, quality
              assurance for real trading systems, and everything in between.
            </p>
            <p style={{ marginTop: '0.8rem' }}>
              When I'm not hunting vulnerabilities or writing smart contracts, I'm probably automating
              test cases or deploying cloud models. My stack is weird and I love it. 🌼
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
