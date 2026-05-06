import styles from './Experience.module.css'

// TODO: Update with your real experience details
const timeline = [
  {
    date: '2023 — 2024',
    role: 'Blockchain Developer Intern',
    org: '🏢 Tech Company · Kuala Lumpur',
    color: 'var(--yellow-mid)',
    bullets: [
      'Developed and audited Solidity smart contracts for production DApps',
      'Integrated Web3.js wallet connectivity and transaction flows',
      'Performed unit testing on smart contract logic with Hardhat',
    ],
  },
  {
    date: '2024',
    role: 'Software Tester — BSAS Trading System',
    org: '🏢 Bursa Malaysia · Kuala Lumpur',
    color: 'var(--pink-mid)',
    bullets: [
      'Executed manual and automated test cases for financial trading modules',
      'Documented and tracked 50+ bugs using Jira with regression cycles',
      'Collaborated with dev team for UAT sign-off and release readiness',
    ],
  },
  {
    date: '2024',
    role: 'AWS ML Engineer (Certification Project)',
    org: '☁ AWS Cloud · Self-Directed',
    color: 'var(--green-mid)',
    bullets: [
      'Designed and deployed ML pipelines using AWS SageMaker and Lambda',
      'Achieved AWS Certified Machine Learning – Specialty certification',
      'Built real-time inference endpoints integrated with S3 and API Gateway',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>My Journey</p>
        <h2 className={styles.title}>Experience 🌸</h2>
        <div className={`${styles.timeline} fade-in`}>
          {timeline.map((item) => (
            <div key={item.role} className={styles.item}>
              <div className={styles.dot} style={{ background: item.color }} />
              <div className={styles.date}>{item.date}</div>
              <div className={styles.role}>{item.role}</div>
              <div className={styles.org}>{item.org}</div>
              <ul className={styles.bullets}>
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
