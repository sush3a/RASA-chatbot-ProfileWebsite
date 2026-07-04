import styles from './Skills.module.css'

const categories = [
  {
    icon: '💻',
    title: 'Programming',
    pills: ['Python', 'JavaScript', 'Solidity', 'SQL', 'React', 'Node.js'],
    color: 'yellow',
  },
  {
    icon: '🔐',
    title: 'Cybersecurity',
    pills: ['Penetration Testing', 'SIEM', 'Network Security', 'Vulnerability Assessment'],
    color: 'pink',
  },
  {
    icon: '🤖',
    title: 'AI / Machine Learning',
    pills: ['TensorFlow', 'AWS SageMaker', 'Data Analysis', 'Scikit-learn'],
    color: 'green',
  },
  {
    icon: '🧪',
    title: 'QA / Testing',
    pills: ['Manual Testing', 'Automation Testing', 'Test Cases', 'Jira', 'Regression Testing'],
    color: 'blue',
  },
  {
    icon: '⛓',
    title: 'Blockchain',
    pills: ['Smart Contracts', 'Web3.js', 'DApp Development', 'Ethereum'],
    color: 'yellow',
  },
  {
    icon: '☁',
    title: 'Cloud & DevOps',
    pills: ['AWS', 'Linux', 'Docker', 'Netlify'],
    color: 'green',
  },
]

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>What I Know</p>
        <h2 className={styles.title}>My Skills 💡</h2>
        <p className={styles.sub}>
          From low-level network security to high-level ML pipelines — here's my technical arsenal.
        </p>
        <div className={`${styles.grid} fade-in`}>
          {categories.map((cat) => (
            <div key={cat.title} className={styles.card}>
              <div className={styles.icon}>{cat.icon}</div>
              <div className={styles.catTitle}>{cat.title}</div>
              <div className={styles.pills}>
                {cat.pills.map((p) => (
                  <span key={p} className={`${styles.pill} ${styles[`pill_${cat.color}`]}`}>{p}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
