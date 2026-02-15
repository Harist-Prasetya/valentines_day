import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/*
  ╔══════════════════════════════════════════════════════════════╗
  ║  CARA MENAMBAH FOTO:                                        ║
  ║  1. Taruh file foto di folder public/photos/                ║
  ║  2. Tambahkan objek baru di array `photos` di bawah ini     ║
  ║  3. Atau gunakan URL foto online langsung                   ║
  ║                                                              ║
  ║  Format: { id: number, src: 'URL/path', caption: 'teks' }  ║
  ╚══════════════════════════════════════════════════════════════╝
*/

const photos = [
    { id: 1, src: '/photos/1.jpeg', caption: 'Forever and always 💝' },
    { id: 2, src: '/photos/2.jpeg', caption: 'Forever and always 💝' },
    { id: 3, src: '/photos/3.jpeg', caption: 'Forever and always 💝' },
    { id: 4, src: '/photos/4.jpeg', caption: 'Forever and always 💝' },
    { id: 5, src: '/photos/5.jpeg', caption: 'Forever and always 💝' },
    { id: 6, src: '/photos/6.jpeg', caption: 'Forever and always 💝' },
    { id: 7, src: '/photos/7.jpeg', caption: 'Forever and always 💝' },
    { id: 8, src: '/photos/8.jpeg', caption: 'Forever and always 💝' },
    { id: 9, src: '/photos/9.jpeg', caption: 'Forever and always 💝' },
    { id: 10, src: '/photos/10.jpeg', caption: 'Forever and always 💝' },
    { id: 11, src: '/photos/11.jpeg', caption: 'Forever and always 💝' },
    { id: 12, src: '/photos/12.jpeg', caption: 'Forever and always 💝' },
    { id: 13, src: '/photos/13.jpeg', caption: 'Forever and always 💝' },
    { id: 14, src: '/photos/14.jpeg', caption: 'Forever and always 💝' },
    { id: 15, src: '/photos/15.jpeg', caption: 'Forever and always 💝' },
]

function PhotoGallery() {
    const [selectedPhoto, setSelectedPhoto] = useState(null)

    return (
        <section className="gallery-section section" id="gallery">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                Our Gallery
            </motion.h2>
            <motion.p
                className="section-subtitle"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                Izinnnnn 📸
            </motion.p>

            {/* Masonry Grid */}
            <div className="gallery-grid">
                {photos.map((photo, i) => (
                    <motion.div
                        key={photo.id}
                        className="gallery-item"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                        onClick={() => setSelectedPhoto(photo)}
                    >
                        <img
                            src={photo.src}
                            alt={photo.caption}
                            loading="lazy"
                        />
                        <div className="gallery-caption">{photo.caption}</div>
                    </motion.div>
                ))}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedPhoto && (
                    <motion.div
                        className="lightbox-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={() => setSelectedPhoto(null)}
                    >
                        <motion.div
                            className="lightbox-content"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="lightbox-close"
                                onClick={() => setSelectedPhoto(null)}
                                aria-label="Close lightbox"
                            >
                                ✕
                            </button>
                            <img src={selectedPhoto.src} alt={selectedPhoto.caption} />
                            <p className="lightbox-caption">{selectedPhoto.caption}</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}

export default PhotoGallery
