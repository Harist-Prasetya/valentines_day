import React, { useState } from 'react'
import { motion } from 'framer-motion'

const loveReasons = [
    {
        emoji: '😊',
        front: 'Cantik',
        back: 'WKkwkwkw, kyk shallow bgt 1st category lgsg begitu, tapi first impressionnya emang manis'
    },
    {
        emoji: '💕',
        front: 'Pinter',
        back: 'Pinter sekali beliau ini, antusias dan ambisius, tapi pinteran gw si :v.'
    },
    {
        emoji: '😂',
        front: 'Positive Vibes',
        back: 'Adalah Pokoknya, intinya vibesnya tidak negatif, yaitu kebalikan dari positif.'
    },
    {
        emoji: '💪',
        front: 'Rajin',
        back: 'Gw Agak Malesan, jadi lumayan biar jadi ada pengingat dan sebagai motivator'
    },
]

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.08,
        }
    }
}

const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }
    }
}

function LoveCards() {
    const [flippedCards, setFlippedCards] = useState(new Set())

    const toggleFlip = (index) => {
        setFlippedCards(prev => {
            const next = new Set(prev)
            if (next.has(index)) {
                next.delete(index)
            } else {
                next.add(index)
            }
            return next
        })
    }

    return (
        <section className="love-section section" id="love-cards">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                Best Quality
            </motion.h2>
            <motion.p
                className="section-subtitle"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                Jujur ga tau mau nulis apa wkkwk, kaga ngarti bikin kartu2 ucapan. Click aja buat kartunya flip
            </motion.p>

            <motion.div
                className="love-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
            >
                {loveReasons.map((reason, i) => (
                    <motion.div
                        key={i}
                        className={`flip-card ${flippedCards.has(i) ? 'flipped' : ''}`}
                        variants={cardVariants}
                        onClick={() => toggleFlip(i)}
                    >
                        <div className="flip-card-inner">
                            <div className="flip-card-front">
                                <div className="flip-card-emoji">{reason.emoji}</div>
                                <h3 className="flip-card-title">{reason.front}</h3>
                                <p className="flip-card-hint">Klik untuk membaca ♥</p>
                            </div>
                            <div className="flip-card-back">
                                <p className="flip-card-message">{reason.back}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    )
}

export default LoveCards
