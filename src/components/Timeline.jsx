import React from 'react'
import { motion } from 'framer-motion'

/*
  ╔══════════════════════════════════════════════════════════════╗
  ║  CARA MENGEDIT TIMELINE:                                    ║
  ║  Ubah atau tambah objek di array `timelineEvents` di bawah  ║
  ║  Format: { year, title, description, icon }                 ║
  ╚══════════════════════════════════════════════════════════════╝
*/

const timelineEvents = [
    {
        year: 'April 2025',
        title: 'First Met',
        description: 'Open Recruitement Ekola, Pertama tau wkwkwk',
        icon: '✨'
    },
    {
        year: 'Ramadhan Tahun lalu',
        title: 'Mulai Dekat',
        description: 'Takjil, Sahur, and the rest is history',
        icon: '💬'
    },
    {
        year: '22 Juni 2025',
        title: 'Official',
        description: 'Cafe di Batu dengan nama yang gaingat :)',
        icon: '💑'
    },
    {
        year: '2025',
        title: 'Valentine Tahun Ini',
        description: 'Wkwkwkwk Ngga tauu cara ngasi bunga, coklat kyk orang orang, jadi ta buatin website aja beliau ini. :))',
        icon: '🌹'
    },
]

function Timeline() {
    return (
        <section className="timeline-section section" id="timeline">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                Our Journey Together
            </motion.h2>
            <motion.p
                className="section-subtitle"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                Setiap langkah bersamamu adalah petualangan terindah 🦋
            </motion.p>

            <div className="timeline-container">
                <div className="timeline-line" />

                {timelineEvents.map((event, i) => (
                    <motion.div
                        key={i}
                        className="timeline-item"
                        initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <motion.div
                            className="timeline-dot"
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.2, type: 'spring', stiffness: 300 }}
                        >
                            {event.icon}
                        </motion.div>
                        <div className="timeline-card glass">
                            <div className="timeline-year">{event.year}</div>
                            <h3 className="timeline-title">{event.title}</h3>
                            <p className="timeline-desc">{event.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}

export default Timeline
