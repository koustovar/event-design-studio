import { motion, useReducedMotion } from 'framer-motion';
import bridal from '../assets/portrait.svg';
import flowers from '../assets/floral.svg';
import planning from '../assets/mandap.svg';
import decor from '../assets/dining.svg';
import mehndi from '../assets/mehndi.svg';
import camera from '../assets/stage.svg';

const services = [
    ['Bridal Parlour & Makeup', 'HD makeup, hairstyling, pre-bridal packages and on-site touch-ups that keep the bride glowing through every celebration.', 'left', bridal],
    ['Floral Design', 'Bouquets, mandap decor, floral arches and table centrepieces styled to match your palette and venue.', 'right', flowers],
    ['Wedding Planning', 'Full-day coordination, vendor management and timeline planning that keeps your day calm, seamless and memorable.', 'left', planning],
    ['Event Decoration & Setup', 'Theme-based décor, lighting, backdrop setups and bespoke styling that transforms every space into a curated experience.', 'right', decor],
    ['Mehndi & Sangeet Styling', 'Stage design, lighting, outfit coordination and entertainment-ready moments for the biggest pre-wedding functions.', 'left', mehndi],
    ['Photography & Videography Tie-ups', 'Partner packages, cinematic reels, album planning and premium collaborations to capture every detail beautifully.', 'right', camera],
];

export default function Services() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <main className="page-shell page-pad">
            <section className="hero-banner">
                <h1>Our Services</h1>
                <p className="muted">From bridal prep to final décor, every detail is styled with luxury, warmth and precision.</p>
            </section>
            <section className="service-list">
                {services.map(([title, desc, side, image], index) => (
                    <motion.article
                        key={title}
                        className={`detail-card ${side === 'right' ? 'reverse' : ''}`}
                        initial={prefersReducedMotion ? false : { opacity: 0, x: side === 'right' ? 40 : -40 }}
                        whileInView={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45, delay: index * 0.05 }}
                    >
                        <img className="detail-visual" src={image} alt={title} />
                        <div className="detail-copy">
                            <h3>{title}</h3>
                            <p className="muted">{desc}</p>
                            <a className="btn btn-secondary" href="/contact">Learn More</a>
                        </div>
                    </motion.article>
                ))}
            </section>
            <section className="panel section-gap">
                <h2 className="section-title">Packages</h2>
                <div className="pricing-grid">
                    {[['Silver', 'Perfect for intimate celebrations', ['1 styling consultation', 'Floral accents', 'Coordination support']], ['Gold', 'Most loved by modern couples', ['Full planning support', 'Bridal styling session', 'Floral & décor curation']], ['Diamond', 'The premium signature experience', ['Dedicated event designer', 'Luxury décor package', 'VIP vendor management']]].map(([tier, blurb, features], index) => (
                        <motion.article key={tier} className={`price-card ${tier === 'Gold' ? 'recommended' : ''}`} initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }} whileInView={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: index * 0.08 }}>
                            {tier === 'Gold' && <span className="badge">Recommended</span>}
                            <h3>{tier}</h3>
                            <p className="muted">{blurb}</p>
                            <ul className="feature-list">{features.map((feature) => <li key={feature}>✓ {feature}</li>)}</ul>
                        </motion.article>
                    ))}
                </div>
            </section>
        </main>
    );
}
