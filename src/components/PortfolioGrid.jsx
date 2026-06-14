import { motion, useReducedMotion } from 'framer-motion';
import mandap from '../assets/mandap.svg';
import floral from '../assets/floral.svg';
import stage from '../assets/stage.svg';
import mehndi from '../assets/mehndi.svg';
import dining from '../assets/dining.svg';
import table from '../assets/table.svg';

const items = [
    { title: 'Garden Mandap', category: 'Weddings', tone: 'gradient-rose', image: mandap },
    { title: 'Floral Arch', category: 'Florals', tone: 'gradient-blush', image: floral },
    { title: 'Sangeet Stage', category: 'Sangeets', tone: 'gradient-sage', image: stage },
    { title: 'Mehndi Setup', category: 'Mehndis', tone: 'gradient-gold', image: mehndi },
    { title: 'Luxury Dining', category: 'Events', tone: 'gradient-ivory', image: dining },
    { title: 'Champagne Table', category: 'Weddings', tone: 'gradient-champagne', image: table },
];

export default function PortfolioGrid() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section className="panel section-gap">
            <h2 className="section-title">A Glimpse of Our Work</h2>
            <div className="masonry-grid">
                {items.map((item, index) => (
                    <motion.article
                        key={item.title}
                        className={`portfolio-card ${item.tone}`}
                        style={{ backgroundImage: `url(${item.image})` }}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                        whileInView={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, delay: index * 0.06 }}
                    >
                        <span className="pill">{item.category}</span>
                        <h3>{item.title}</h3>
                        <div className="overlay">View Gallery</div>
                    </motion.article>
                ))}
            </div>
            <a className="btn btn-primary" href="/portfolio">See Full Portfolio</a>
        </section>
    );
}
