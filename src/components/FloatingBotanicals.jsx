import { useMemo, useState, useEffect } from 'react'
import styles from './FloatingBotanicals.module.css'

const SVG = {
  sakura: (fill) => `
    <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="14" rx="9" ry="16" fill="${fill}"/>
      <ellipse cx="30" cy="14" rx="9" ry="16" transform="rotate(72 30 30)"  fill="${fill}"/>
      <ellipse cx="30" cy="14" rx="9" ry="16" transform="rotate(144 30 30)" fill="${fill}"/>
      <ellipse cx="30" cy="14" rx="9" ry="16" transform="rotate(216 30 30)" fill="${fill}"/>
      <ellipse cx="30" cy="14" rx="9" ry="16" transform="rotate(288 30 30)" fill="${fill}"/>
      <circle cx="30" cy="30" r="6" fill="#fde68a"/>
    </svg>`,

  daisy: (fill) => `
    <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="12" rx="7" ry="14" fill="${fill}"/>
      <ellipse cx="30" cy="12" rx="7" ry="14" transform="rotate(45 30 30)"  fill="${fill}"/>
      <ellipse cx="30" cy="12" rx="7" ry="14" transform="rotate(90 30 30)"  fill="${fill}"/>
      <ellipse cx="30" cy="12" rx="7" ry="14" transform="rotate(135 30 30)" fill="${fill}"/>
      <ellipse cx="30" cy="12" rx="7" ry="14" transform="rotate(180 30 30)" fill="${fill}"/>
      <ellipse cx="30" cy="12" rx="7" ry="14" transform="rotate(225 30 30)" fill="${fill}"/>
      <ellipse cx="30" cy="12" rx="7" ry="14" transform="rotate(270 30 30)" fill="${fill}"/>
      <ellipse cx="30" cy="12" rx="7" ry="14" transform="rotate(315 30 30)" fill="${fill}"/>
      <circle cx="30" cy="30" r="8" fill="#fbbf24"/>
    </svg>`,

  petal: (fill) => `
    <svg viewBox="0 0 36 52" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 3 Q30 18 18 48 Q6 18 18 3Z" fill="${fill}"/>
    </svg>`,

  leaf: (fill) => `
    <svg viewBox="0 0 40 56" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 4 Q36 22 20 52 Q4 22 20 4Z" fill="${fill}"/>
      <line x1="20" y1="7" x2="20" y2="48"
            stroke="${fill}" stroke-width="2" opacity="0.5" fill="none"/>
    </svg>`,

  fourPetal: (fill) => `
    <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="14" rx="9" ry="15" fill="${fill}"/>
      <ellipse cx="30" cy="14" rx="9" ry="15" transform="rotate(90 30 30)"  fill="${fill}"/>
      <ellipse cx="30" cy="14" rx="9" ry="15" transform="rotate(180 30 30)" fill="${fill}"/>
      <ellipse cx="30" cy="14" rx="9" ry="15" transform="rotate(270 30 30)" fill="${fill}"/>
      <circle cx="30" cy="30" r="7" fill="#fde68a"/>
    </svg>`,

  sparkle: (fill) => `
    <svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
      <polygon
        points="15,2 17,12 28,15 17,18 15,28 13,18 2,15 13,12"
        fill="${fill}"/>
    </svg>`,
}

const PALETTES = [
  { fill: '#f9c4d2', glow: 'drop-shadow(0 3px 8px #e05b8b33)' },  
  { fill: '#ffd7b5', glow: 'drop-shadow(0 3px 8px #f5a36033)' },  
  { fill: '#d4b8f0', glow: 'drop-shadow(0 3px 8px #9f6aed33)' },  
  { fill: '#fde68a', glow: 'drop-shadow(0 3px 8px #f59e0b33)' },  
  { fill: '#a7f3d0', glow: 'drop-shadow(0 3px 8px #10b98133)' },  
]

const SPARKLE_COLORS = ['#fbbf24', '#f9c4d2', '#d4b8f0', '#a7f3d0']
const SHAPES = ['sakura', 'daisy', 'petal', 'leaf', 'fourPetal']

const CONFIG = {
  botanicals : 24,   
  sparkles   : 6,    
  gutter     : 18,   
  minSize    : 14,   
  maxSize    : 44,   
  minDur     : 11,   
  maxDur     : 22,   
}

const rand = (min, max) => Math.random() * (max - min) + min
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

export default function FloatingBotanicals() {

  const [heroVisible, setHeroVisible] = useState(true)

  useEffect(() => {
    const hero = document.getElementById('home')   
    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      {
        threshold: 0,        
        rootMargin: '0px',
      }
    )
    observer.observe(hero)
    return () => observer.disconnect()             
  }, [])

  const floaters = useMemo(() => {
    const items = []

    for (let i = 0; i < CONFIG.botanicals; i++) {
      const isLeft  = i % 2 === 0
      const palette = pick(PALETTES)
      const shape   = pick(SHAPES)
      const size    = rand(CONFIG.minSize, CONFIG.maxSize)
      const left    = isLeft
        ? rand(0, CONFIG.gutter)
        : rand(100 - CONFIG.gutter, 100)

      items.push({
        id       : `b-${i}`,
        svg      : SVG[shape](palette.fill),
        left,
        size,
        duration : rand(CONFIG.minDur, CONFIG.maxDur),
        delay    : -rand(0, 20),
        filter   : palette.glow,
        isSparkle: false,
      })
    }

    for (let i = 0; i < CONFIG.sparkles; i++) {
      const isLeft = i % 2 === 0
      const color  = pick(SPARKLE_COLORS)
      const left   = isLeft
        ? rand(2, CONFIG.gutter)
        : rand(100 - CONFIG.gutter, 98)

      items.push({
        id       : `s-${i}`,
        svg      : SVG.sparkle(color),
        left,
        size     : rand(10, 20),
        duration : rand(7, 13),
        delay    : -rand(0, 10),
        filter   : 'drop-shadow(0 0 6px #fde68a)',
        isSparkle: true,
      })
    }

    return items
  }, [])  

  return (
    <div className={styles.layer} aria-hidden="true"
    style={{opacity   : heroVisible ? 1 : 0, transition: 'opacity 0.6s ease',}}
    >
      {floaters.map((f) => (
        <div
          key={f.id}
          className={`${styles.floater} ${f.isSparkle ? styles.sparkle : ''}`}
          style={{
            left             : `${f.left}%`,
            width            : `${f.size}px`,
            animationDuration: `${f.duration}s`,
            animationDelay   : `${f.delay}s`,
            filter           : f.filter,
          }}
          dangerouslySetInnerHTML={{ __html: f.svg }}
        />
      ))}
    </div>
  )
}