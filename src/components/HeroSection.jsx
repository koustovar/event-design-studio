import { motion, useReducedMotion } from 'framer-motion';

export default function HeroSection() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section className="hero-shell">
            <div className="hero-glow" />
            <motion.div className="hero-copy" initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }} animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <p className="tagline">Your Dream Day, Perfectly Designed</p>
                <h1>Where Every Petal Tells Your Story</h1>
                <p className="subcopy">Luxury wedding planning, floral artistry & bridal styling — all under one roof.</p>
                <div className="cta-row">
                    <a className="btn btn-primary" href="/contact">Book a Consultation</a>
                    <a className="btn btn-secondary" href="/portfolio">Explore Our Work</a>
                </div>
            </motion.div>
            <motion.div className="hero-card" initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }} animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
                <div className="mini-card">Luxury • Floral • Planning</div>
                <div className="mini-card accent">500+ weddings • 12+ years</div>
                <div className="mini-card">Kolkata | Delhi | Mumbai</div>
            </motion.div>
            <div className="petal petal-a" />
            <div className="petal petal-b" />
            <div className="petal petal-c" />
        </section>
    );
}
