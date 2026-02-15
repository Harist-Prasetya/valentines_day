import React from 'react'
import { motion } from 'framer-motion'
import './App.css'
import HeroSection from './components/HeroSection'
import DaysCounter from './components/DaysCounter'
import PhotoGallery from './components/PhotoGallery'
import Timeline from './components/Timeline'
import LoveCards from './components/LoveCards'
import ValentineGame from './components/ValentineGame'
import Footer from './components/Footer'

/*
  ╔══════════════════════════════════════════════════╗
  ║        ERD — Valentine's Digital Memoir          ║
  ╠══════════════════════════════════════════════════╣
  ║                                                  ║
  ║  ┌──────────┐       ┌──────────────┐             ║
  ║  │   User   │──1:N──│   Gallery    │             ║
  ║  │──────────│       │──────────────│             ║
  ║  │ id       │       │ id           │             ║
  ║  │ name     │       │ userId       │             ║
  ║  │ nickname │       │ src          │             ║
  ║  │ birthDate│       │ caption      │             ║
  ║  │ role     │       │ order        │             ║
  ║  └──────────┘       └──────────────┘             ║
  ║       │                                          ║
  ║       │1:N          ┌──────────────┐             ║
  ║       ├─────────────│TimelineEvents│             ║
  ║       │             │──────────────│             ║
  ║       │             │ id           │             ║
  ║       │             │ userId       │             ║
  ║       │             │ year         │             ║
  ║       │             │ title        │             ║
  ║       │             │ description  │             ║
  ║       │             │ icon         │             ║
  ║       │             └──────────────┘             ║
  ║       │                                          ║
  ║       │1:N          ┌──────────────┐             ║
  ║       └─────────────│ LoveMessages │             ║
  ║                     │──────────────│             ║
  ║                     │ id           │             ║
  ║                     │ userId       │             ║
  ║                     │ front        │             ║
  ║                     │ back         │             ║
  ║                     │ emoji        │             ║
  ║                     └──────────────┘             ║
  ╚══════════════════════════════════════════════════╝

  Mermaid ERD:
  
  ```mermaid
  erDiagram
    User {
      int id PK
      string name
      string nickname
      date birthDate
      string role
    }
    Gallery {
      int id PK
      int userId FK
      string src
      string caption
      int order
    }
    TimelineEvents {
      int id PK
      int userId FK
      string year
      string title
      text description
      string icon
    }
    LoveMessages {
      int id PK
      int userId FK
      string front
      text back
      string emoji
    }
    User ||--o{ Gallery : "has"
    User ||--o{ TimelineEvents : "experiences"
    User ||--o{ LoveMessages : "receives"
  ```
*/

function App() {
    return (
        <div className="app">
            {/* Floating Hearts Background */}
            <div className="floating-hearts" aria-hidden="true">
                {[...Array(15)].map((_, i) => (
                    <span
                        key={i}
                        className="heart-particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 8}s`,
                            animationDuration: `${6 + Math.random() * 8}s`,
                            fontSize: `${12 + Math.random() * 20}px`,
                            opacity: 0.15 + Math.random() * 0.2
                        }}
                    >
                        ♥
                    </span>
                ))}
            </div>

            {/* Navigation Dots */}
            <nav className="nav-dots" aria-label="Section navigation">
                {['hero', 'counter', 'gallery', 'timeline', 'love-cards', 'game'].map((id, i) => (
                    <a key={id} href={`#${id}`} className="nav-dot" aria-label={`Go to ${id} section`}>
                        <span className="nav-dot-inner" />
                    </a>
                ))}
            </nav>

            <HeroSection />
            <DaysCounter />
            <PhotoGallery />
            <Timeline />
            <LoveCards />
            <ValentineGame />
            <Footer />
        </div>
    )
}

export default App
