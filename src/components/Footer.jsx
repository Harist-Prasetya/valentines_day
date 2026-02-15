import React from 'react'
import { motion } from 'framer-motion'

function Footer() {
    return (
        <footer className="footer">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <span className="footer-heart">💝</span>
                <p className="footer-text">
                    Dibuat dengan sepenuh hati untuk Anindya Salsabilla
                </p>
                <p className="footer-sub">
                    Valentine's Digital Memoir {new Date().getFullYear()}
                </p>
            </motion.div>
        </footer>
    )
}

export default Footer
