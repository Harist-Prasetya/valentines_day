import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

function ValentineGame() {
    const [clicked, setClicked] = useState(false)

    const handleClick = () => {
        if (clicked) return
        setClicked(true)

        const colors = ['#b76e79', '#d4a0a7', '#e8b4bc', '#f5d5d8', '#ff6b8a', '#ff85a2']

        // Big center burst
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { x: 0.5, y: 0.5 },
            colors,
            startVelocity: 45,
        })

        // Side streams
        const end = Date.now() + 3000
        const frame = () => {
            confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0, y: 0.7 }, colors })
            confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1, y: 0.7 }, colors })
            if (Date.now() < end) requestAnimationFrame(frame)
        }
        frame()
    }

    return (
        <section className="game-section section" id="game">
            <AnimatePresence mode="wait">
                {!clicked ? (
                    <motion.div
                        key="icon"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.4 }}
                        style={{ textAlign: 'center' }}
                    >
                        <motion.button
                            onClick={handleClick}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '4rem',
                                filter: 'drop-shadow(0 0 24px rgba(183, 110, 121, 0.5))',
                                outline: 'none',
                            }}
                            whileHover={{ scale: 1.25 }}
                            whileTap={{ scale: 0.9 }}
                            animate={{
                                scale: [1, 1.12, 1],
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            aria-label="Click for a surprise"
                        >
                            💝
                        </motion.button>
                        <p style={{
                            fontFamily: 'var(--font-script)',
                            color: 'var(--text-muted)',
                            fontSize: '0.95rem',
                            marginTop: '12px',
                        }}>
                            tap me
                        </p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="msg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, type: 'spring', stiffness: 150 }}
                        style={{ textAlign: 'center' }}
                    >
                        <div style={{ fontSize: '3.5rem', marginBottom: '20px' }}>💕</div>
                        <p style={{
                            fontFamily: 'var(--font-script)',
                            fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
                            color: 'var(--rose-gold-light)',
                            lineHeight: 1.7,
                        }}>
                            Happy Valentine's Day, Anindya Salsabilla ✨
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}

export default ValentineGame
