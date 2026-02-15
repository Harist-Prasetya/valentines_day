import React from 'react'
import { motion } from 'framer-motion'

const titleWords = ['Happy', "Valentine's", 'Day']

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3,
        }
    }
}

const wordVariants = {
    hidden: {
        opacity: 0,
        y: 60,
        rotateX: -40,
        filter: 'blur(10px)'
    },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.8,
            ease: [0.34, 1.56, 0.64, 1]
        }
    }
}

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay, ease: 'easeOut' }
    })
}

function HeroSection() {
    return (
        <section className="hero" id="hero">
            <motion.p
                className="hero-badge"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                ✦ 14 February ✦
            </motion.p>

            <motion.h1
                className="hero-title"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {titleWords.map((word, i) => (
                    <motion.span key={i} className="word" variants={wordVariants}>
                        {word}
                    </motion.span>
                ))}
            </motion.h1>

            <motion.h2
                className="hero-name"
                variants={fadeUp}
                custom={0.8}
                initial="hidden"
                animate="visible"
            >
                Anindya Salsabilla
            </motion.h2>

            <motion.p
                className="hero-subtitle"
                variants={fadeUp}
                custom={1.1}
                initial="hidden"
                animate="visible"
            >
                For Anindya salsabilla — May every second we spent with each other be filled with love, laughter, and happiness. 💌
            </motion.p>

            <motion.div
                className="hero-heart"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.5, type: 'spring', stiffness: 200 }}
            >
                💝
            </motion.div>

            <div className="hero-scroll-hint">
                <span></span>
                <div className="scroll-line" />
            </div>
        </section>
    )
}

export default HeroSection
