import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// Hari Jadian: 22 Juni 2025
const ANNIVERSARY_DATE = new Date(2025, 5, 22) // Month is 0-indexed → 5 = Juni

function calculateAge(birthDate) {
    const now = new Date()
    const diff = now - birthDate

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const years = Math.floor(days / 365.25)
    const months = Math.floor((days % 365.25) / 30.44)
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const remainingDays = Math.floor(days - (years * 365.25) - (months * 30.44))

    return { years, months, days, hours, remainingDays }
}

function DaysCounter() {
    const [counts, setCounts] = useState(calculateAge(ANNIVERSARY_DATE))

    useEffect(() => {
        const interval = setInterval(() => {
            setCounts(calculateAge(ANNIVERSARY_DATE))
        }, 1000 * 60) // update every minute
        return () => clearInterval(interval)
    }, [])

    const stats = [
        { value: counts.years, label: 'Tahun' },
        { value: counts.months, label: 'Bulan' },
        { value: counts.remainingDays, label: 'Hari' },
        { value: counts.days.toLocaleString(), label: 'Total Hari' },
    ]

    return (
        <section className="counter-section section" id="counter">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                Days Since Official
            </motion.h2>
            <motion.p
                className="section-subtitle"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                22 Juni 2025 — Hari dunia menjadi lebih indah ✨
            </motion.p>

            <div className="counter-grid">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        className="counter-card glass"
                        initial={{ opacity: 0, y: 40, scale: 0.9 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                        <div className="counter-value">{stat.value}</div>
                        <div className="counter-label">{stat.label}</div>
                    </motion.div>
                ))}
            </div>

            <motion.p
                className="counter-message"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
            >
                Tanggalnya bener kan.....Hehe :v
            </motion.p>
        </section>
    )
}

export default DaysCounter
