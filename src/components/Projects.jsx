import { useRef } from 'react'
import styles from './Projects.module.css'

/* --- Inline SVG Social/Website Icons --- */
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
)

const thumbIcons = {
  portfolio: (
    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="6" height="6" rx="1" />
      <rect x="16" y="7" width="6" height="6" rx="1" />
      <rect x="9" y="15" width="6" height="6" rx="1" />
      <path d="M8 10h8M5 13v2a2 2 0 0 0 2 2h2M19 13v2a2 2 0 0 1-2 2h-2" />
    </svg>
  ),
  // ml: (
  //   <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
  //     <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
  //     <circle cx="12" cy="12" r="4" />
  //   </svg>
  // ),
  game: (
    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6M10 3v5l-4 7v4h12v-4l-4-7V3" />
      <circle cx="12" cy="15" r="1" />
    </svg>
  ),
  cyber: (
    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  // smart: (
  //   <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
  //     <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
  //     <polyline points="14 2 14 8 20 8" />
  //     <line x1="16" y1="13" x2="8" y2="13" />
  //     <line x1="16" y1="17" x2="8" y2="17" />
  //     <polyline points="10 9 9 9 8 9" />
  //   </svg>
  // ),
  // portfolio: (
  //   <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
  //     <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
  //     <line x1="8" y1="21" x2="16" y2="21" />
  //     <line x1="12" y1="17" x2="12" y2="21" />
  //   </svg>
  // ),
}


const Sparkle = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
)

const Flower = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 2C10.5 2 9.5 3.5 9.5 5C9.5 6.5 10.5 8 12 8C13.5 8 14.5 6.5 14.5 5C14.5 3.5 13.5 2 12 2ZM5 9.5C3.5 9.5 2 10.5 2 12C2 13.5 3.5 14.5 5 14.5C6.5 14.5 8 13.5 8 12C8 10.5 6.5 9.5 5 9.5ZM19 9.5C17.5 9.5 16 10.5 16 12C16 13.5 17.5 14.5 19 14.5C20.5 14.5 22 13.5 22 12C22 10.5 20.5 9.5 19 9.5ZM12 16C10.5 16 9.5 17.5 9.5 19C9.5 20.5 10.5 22 12 22C13.5 22 14.5 20.5 14.5 19C14.5 17.5 13.5 16 12 16ZM6.7 6.7C5.6 7.8 5.6 9.6 6.7 10.7C7.8 11.8 9.6 11.8 10.7 10.7C11.8 9.6 11.8 7.8 10.7 6.7C9.6 5.6 7.8 5.6 6.7 6.7ZM17.3 17.3C16.2 18.4 16.2 20.2 17.3 21.3C18.4 22.4 20.2 22.4 21.3 21.3C22.4 20.2 22.4 18.4 21.3 17.3C20.2 16.2 18.4 16.2 17.3 17.3ZM17.3 6.7C18.4 5.6 20.2 5.6 21.3 6.7C22.4 7.8 22.4 9.6 21.3 10.7C20.2 11.8 18.4 11.8 17.3 10.7C16.2 9.6 16.2 7.8 17.3 6.7ZM6.7 17.3C5.6 16.2 3.8 16.2 2.7 17.3C1.6 18.4 1.6 20.2 2.7 21.3C3.8 22.4 5.6 22.4 6.7 21.3C7.8 20.2 7.8 18.4 6.7 17.3ZM12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z" />
  </svg>
)

const Bubble = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1">
    <circle cx="12" cy="12" r="10" />
    <path d="M6 10a6 6 0 0 1 6-6" strokeLinecap="round" />
  </svg>
)

const projects = [
  // {
  //   thumbClass: 'blockchain',
  //   title: 'Blockchain Archiv3 App',
  //   desc: 'Decentralized, tamper-proof e-book and Web3.js. Every vote is immutable on the Ethereum blockchain.',
  //   techs: [{ label: 'Solidity', color: 'yellow' }, { label: 'Web3.js', color: 'yellow' }, { label: 'React', color: 'yellow' }],
  //   github: 'https://github.com/sush3a/blockchain-archiv3',
  //   demo: 'https://your-demo.netlify.app',
  // },
  // {
  //   thumbClass: 'ml',
  //   title: 'To be confirmed',
  //   desc: 'End-to-end ML pipeline deployed on AWS SageMaker. Trains, evaluates, and serves predictions via REST API.',
  //   techs: [{ label: 'AWS SageMaker', color: 'green' }, { label: 'Python', color: 'green' }, { label: 'TensorFlow', color: 'green' }],
  //   github: 'https://github.com/',
  //   demo: null,
  // },
  
  {
    thumbClass: 'cyber',
    title: 'Image Steganography Malware Detection System Using CNN',
    desc: 'Final Year Project: Developed a CNN-based system to detect hidden malware in images. Achieved 95% accuracy on test dataset. Implemented data preprocessing, model training, and evaluation using Python and TensorFlow. Integrated the model into a user-friendly interface for real-time scanning of image files.',
    techs: [{ label: 'Python', color: 'pink' }, { label: 'Deep Learning', color: 'pink' }, { label: 'UI/UX', color: 'pink' }],
    github: 'https://github.com/sush3a/Image-Steganography-Malware-Detection-System-Using-CNN',
  },

  {
    thumbClass: 'game',
    title: 'Pokedle - Pokemon Wordle game',
    desc: 'Develo a web based wordle game in Pokemon concept to practice the CI/CD and batch job update.',
    techs: [{ label: 'Js', color: 'blue' }, { label: 'Flask', color: 'blue' }, { label: 'Apscheduler', color: 'blue' }],
    github: 'https://github.com/sush3a/Pokedle',
    demo: null,
  },
  {
    thumbClass: 'portfolio',
    title: 'Profile Website Template with Rule-Based Chatbot',
    desc: 'Built a responsive personal profile website to showcase my background, certifications, skills, and projects.',
    techs: [{ label: 'React Js', color: 'yellow' }, { label: 'Python', color: 'yellow' }, { label: 'HTML', color: 'yellow' }],
    github: 'https://github.com/sush3a/RASA-chatbot-ProfileWebsite',
    demo: null,
  },
  // {
  //   thumbClass: 'portfolio',
  //   title: 'RASA Portfolio Website',
  //   desc: "Portfolio website built with React + Vite, animated with CSS, deployed on Netlify, powered by a Rasa chatbot.",
  //   techs: [{ label: 'React Js', color: 'blue' }, { label: 'Vite', color: 'blue' }, { label: 'RASA', color: 'blue' }, { label: 'Netlify', color: 'blue' }],
  //   github: 'https://github.com/sush3a/aii-portfolio',
  //   demo: null,
  // },
]

export default function Projects() {
  const sliderRef = useRef(null)

  const slide = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <section id="projects" className={styles.section}>
      {/* Big Cutesy Whimsical Background Animations */}
      <div className={styles.floatingContainer} aria-hidden="true">
        <Sparkle className={`${styles.floatShape} ${styles.sparkle1}`} />
        <Flower className={`${styles.floatShape} ${styles.flower1}`} />
        <Bubble className={`${styles.floatShape} ${styles.bubble1}`} />
        <Sparkle className={`${styles.floatShape} ${styles.sparkle2}`} />
        <Flower className={`${styles.floatShape} ${styles.flower2}`} />
        <Bubble className={`${styles.floatShape} ${styles.bubble2}`} />
        <Sparkle className={`${styles.floatShape} ${styles.sparkle3}`} />
        <Flower className={`${styles.floatShape} ${styles.flower3}`} />
        <Bubble className={`${styles.floatShape} ${styles.bubble3}`} />
        <Sparkle className={`${styles.floatShape} ${styles.sparkle4}`} />
      </div>

      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <p className={styles.label}>What I have been Grinding</p>
            <h2 className={styles.title}>Github Projects</h2>
            <p className={styles.sub}>Self-paced projects. Created out of curiosity and passion.</p>
          </div>
          
          {/* Slider Navigation Controls */}
          <div className={styles.navButtons}>
            <button onClick={() => slide('left')} className={styles.navBtn} aria-label="Slide Left">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <button onClick={() => slide('right')} className={styles.navBtn} aria-label="Slide Right">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </div>

        {/* Horizontal Slider Track */}
        <div className={styles.sliderTrack} ref={sliderRef}>
          {projects.map((p) => (
            <div key={p.title} className={styles.card}>
              <div className={`${styles.thumb} ${styles[p.thumbClass]}`}>
                {thumbIcons[p.thumbClass]}
              </div>
              <div className={styles.body}>
                <div className={styles.projectTitle}>{p.title}</div>
                <div className={styles.desc}>{p.desc}</div>
                <div className={styles.techs}>
                  {p.techs.map((t) => (
                    <span key={t.label} className={`${styles.pill} ${styles[`pill_${t.color}`]}`}>
                      {t.label}
                    </span>
                  ))}
                </div>
                <div className={styles.foot}>
                  <a href={p.github} target="_blank" rel="noreferrer" className={styles.projBtn}>
                    <GitHubIcon /> GitHub
                  </a>
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className={styles.projBtn}>
                      <GlobeIcon /> Website
                    </a>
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