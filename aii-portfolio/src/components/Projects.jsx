import styles from './Projects.module.css'

// TODO: Replace placeholder data with your real project details
const projects = [
  {
    emoji: '⛓',
    thumbClass: 'blockchain',
    title: 'Blockchain Voting App',
    desc: 'Decentralized, tamper-proof voting system built with Solidity and Web3.js. Every vote is immutable on the Ethereum blockchain.',
    techs: [{ label: 'Solidity', color: 'yellow' }, { label: 'Web3.js', color: 'yellow' }, { label: 'React', color: 'yellow' }],
    github: 'https://github.com/',
    demo: 'https://your-demo.netlify.app',
  },
  {
    emoji: '🤖',
    thumbClass: 'ml',
    title: 'AWS ML Prediction System',
    desc: 'End-to-end ML pipeline deployed on AWS SageMaker. Trains, evaluates, and serves predictions via REST API.',
    techs: [{ label: 'AWS SageMaker', color: 'green' }, { label: 'Python', color: 'green' }, { label: 'TensorFlow', color: 'green' }],
    github: 'https://github.com/',
    demo: null,
  },
  {
    emoji: '🧪',
    thumbClass: 'qa',
    title: 'Bursa Trading System QA',
    desc: 'Comprehensive test suite for BSAS trading platform. Automated regression tests, bug reports, and edge-case coverage.',
    techs: [{ label: 'Selenium', color: 'blue' }, { label: 'Jira', color: 'blue' }, { label: 'Test Plans', color: 'blue' }],
    github: 'https://github.com/',
    demo: null,
  },
  {
    emoji: '🛡',
    thumbClass: 'cyber',
    title: 'Cybersecurity Scanner Tool',
    desc: 'Python-based network vulnerability scanner with SIEM integration. Detects open ports, weak configs, and known CVEs.',
    techs: [{ label: 'Python', color: 'pink' }, { label: 'Nmap', color: 'pink' }, { label: 'SIEM', color: 'pink' }],
    github: 'https://github.com/',
    demo: null,
  },
  {
    emoji: '📜',
    thumbClass: 'smart',
    title: 'Smart Contract Marketplace',
    desc: 'NFT marketplace with royalty splits and escrow using audited Solidity contracts. Gas-optimized and secure.',
    techs: [{ label: 'Solidity', color: 'yellow' }, { label: 'Hardhat', color: 'yellow' }, { label: 'OpenZeppelin', color: 'yellow' }],
    github: 'https://github.com/',
    demo: 'https://your-demo.netlify.app',
  },
  {
    emoji: '🌐',
    thumbClass: 'portfolio',
    title: 'This Portfolio Website',
    desc: "You're looking at it! Built with React + Vite, animated with CSS, deployed on Netlify, powered by a Rasa chatbot.",
    techs: [{ label: 'React', color: 'blue' }, { label: 'Vite', color: 'blue' }, { label: 'Rasa', color: 'blue' }, { label: 'Netlify', color: 'blue' }],
    github: 'https://github.com/',
    demo: null,
  },
]

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>What I Built</p>
        <h2 className={styles.title}>Projects 🚀</h2>
        <p className={styles.sub}>Real projects, real impact. Each one a new challenge conquered.</p>
        <div className={`${styles.grid} fade-in`}>
          {projects.map((p) => (
            <div key={p.title} className={styles.card}>
              <div className={`${styles.thumb} ${styles[p.thumbClass]}`}>{p.emoji}</div>
              <div className={styles.body}>
                <div className={styles.projectTitle}>{p.title}</div>
                <div className={styles.desc}>{p.desc}</div>
                <div className={styles.techs}>
                  {p.techs.map((t) => (
                    <span key={t.label} className={`${styles.pill} ${styles[`pill_${t.color}`]}`}>{t.label}</span>
                  ))}
                </div>
                <div className={styles.foot}>
                  <a href={p.github} target="_blank" rel="noreferrer" className={styles.projBtn}>GitHub 🐱</a>
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className={styles.projBtn}>Live Demo 🌐</a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
