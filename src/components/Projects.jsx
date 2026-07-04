import styles from './Projects.module.css'

// TODO: Replace placeholder data with your real project details
const projects = [
  {
    emoji: '⛓',
    thumbClass: 'blockchain',
    title: 'Blockchain Archiv3 App',
    desc: 'Decentralized, tamper-proof e-book and Web3.js. Every vote is immutable on the Ethereum blockchain.',
    techs: [{ label: 'Solidity', color: 'yellow' }, { label: 'Web3.js', color: 'yellow' }, { label: 'React', color: 'yellow' }],
    github: 'https://github.com/sush3a/blockchain-archiv3',
    demo: 'https://your-demo.netlify.app',
  },
  {
    emoji: '🤖',
    thumbClass: 'ml',
    title: 'To be confirmed',
    desc: 'End-to-end ML pipeline deployed on AWS SageMaker. Trains, evaluates, and serves predictions via REST API.',
    techs: [{ label: 'AWS SageMaker', color: 'green' }, { label: 'Python', color: 'green' }, { label: 'TensorFlow', color: 'green' }],
    github: 'https://github.com/',
    demo: null,
  },
  {
    emoji: '🧪',
    thumbClass: 'qa',
    title: 'QA Wiki - Comprehensive Guide to Software Testing',
    desc: 'Comprehensive guide fro software testing, including manual and Automated regression tests, bug reports, and edge-case coverage.',
    techs: [{ label: 'Katalon Studio', color: 'blue' }, { label: 'Playwright', color: 'blue' }, { label: 'Selenium', color: 'blue' }, { label: 'Jira', color: 'blue' }],
    github: 'https://github.com/qa-wiki',
    demo: null,
  },
  {
    emoji: '🛡',
    thumbClass: 'cyber',
    title: 'Image Steganography Malware Detection System Using CNN',
    desc: 'Final Year Project: Developed a CNN-based system to detect hidden malware in images. Achieved 95% accuracy on test dataset. Implemented data preprocessing, model training, and evaluation using Python and TensorFlow. Integrated the model into a user-friendly interface for real-time scanning of image files. A novel approach to cybersecurity leveraging machine learning for enhanced threat detection such as image steganography malware.',
    techs: [{ label: 'Python', color: 'pink' }, { label: 'Deep Learning', color: 'pink' }, { label: 'UI/UX', color: 'pink' }],
    github: 'https://github.com/deStegAi',
    demo: 'https://your-demo.netlify.app',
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
    title: 'RASA Portfolio Website',
    desc: "Portfolio website built with React + Vite, animated with CSS, deployed on Netlify, powered by a Rasa chatbot.",
    techs: [{ label: 'React Js', color: 'blue' }, { label: 'Vite', color: 'blue' }, { label: 'RASA', color: 'blue' }, { label: 'Netlify', color: 'blue' }],
    github: 'https://github.com/sush3a/aii-portfolio',
    demo: null,
  },
]

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>What I have been Grinding</p>
        <h2 className={styles.title}> Github Projects 🚀</h2>
        <p className={styles.sub}>Self-paced project. Created out of curiousity and passion.</p>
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
                    <a href={p.demo} target="_blank" rel="noreferrer" className={styles.projBtn}>Web 🌐</a>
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
