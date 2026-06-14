import { motion, useReducedMotion } from 'framer-motion';

const services = [
    ['🌸', 'Floral Design'],
    ['💍', 'Wedding Planning'],
    ['💄', 'Bridal Parlour'],
    ['🎪', 'Event Styling'],
    ['🕊️', 'Décor & Setup'],
];

export default function ServicesStrip() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section className="panel section-gap">
            <h2 className="section-title">Signature Services</h2>
            <div className="service-strip">
                {services.map((item, index) => (
                    <motion.article
                        key={item[1]}
                        className="service-card"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.95 }}
                        whileInView={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.45, delay: index * 0.08 }}
                        whileHover={{ y: -6, scale: 1.02 }}
                    >
                        <div className="service-icon">{item[0]}</div>
                        <h3>{item[1]}</h3>
                        <p className="muted">Curated with elegance, texture and a premium finish.</p>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}
