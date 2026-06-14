import { motion, useReducedMotion } from 'framer-motion';

const tabs = ['All', 'Weddings', 'Florals', 'Mehndis', 'Events', 'Sangeets'];
const items = [
    { title: 'Garden Mandap', tag: 'Weddings', tone: 'gradient-rose' },
    { title: 'Floral Arch', tag: 'Florals', tone: 'gradient-blush' },
    { title: 'Mehndi Lounge', tag: 'Mehndis', tone: 'gradient-sage' },
    { title: 'Sangeet Stage', tag: 'Sangeets', tone: 'gradient-gold' },
    { title: 'Champagne Dining', tag: 'Events', tone: 'gradient-champagne' },
    { title: 'Rose Table', tag: 'Weddings', tone: 'gradient-ivory' },
];

export default function Portfolio() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <main className="page-shell page-pad">
            <section className="panel section-gap">
                <h1 className="section-title">Portfolio</h1>
                <div className="filter-row">{tabs.map((tab) => <button className={`filter-chip ${tab === 'All' ? 'active' : ''}`} key={tab}>{tab}</button>)}</div>
                <div className="masonry-grid portfolio-grid">
                    {items.map((item, index) => (
                        <motion.article key={item.title} className={`portfolio-card ${item.tone}`} initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }} whileInView={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.35, delay: index * 0.04 }}>
                            <span className="pill">{item.tag}</span>
                            <h3>{item.title}</h3>
                            <div className="overlay">View Gallery</div>
                        </motion.article>
                    ))}
                </div>
            </section>
            <motion.section className="spotlight-card" initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }} whileInView={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4 }}>
                <h2>Wedding of the Season</h2>
                <p className="muted">A blush and champagne palette, hand-tied florals, candlelit mandap and a cinematic day-of flow.</p>
                <div className="spotlight-grid">
                    <div className="detail-visual gradient-blush" />
                    <div className="detail-visual gradient-rose" />
                    <div className="detail-visual gradient-sage" />
                </div>
            </motion.section>
        </main>
    );
}
