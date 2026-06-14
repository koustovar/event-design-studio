import { motion, useReducedMotion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import portrait from '../assets/portrait.svg';
import ServicesStrip from '../components/ServicesStrip';
import FlowerDivider from '../components/FlowerDivider';
import PortfolioGrid from '../components/PortfolioGrid';
import TestimonialCarousel from '../components/TestimonialCarousel';

export default function Home() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <main className="page-shell">
            <HeroSection />
            <FlowerDivider />
            <ServicesStrip />
            <section className="about-grid panel section-gap">
                <img className="portrait-card" src={portrait} alt="Luxury wedding styling and floral design" />
                <motion.article initial={prefersReducedMotion ? false : { opacity: 0, x: 30 }} whileInView={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45 }} className="copy-card">
                    <h2>Why Bloome & Co.?</h2>
                    <p className="muted">We design intimate, luxurious celebrations with an editorial eye, calm planning and heartfelt floral storytelling. Every event feels personal, timeless and easy for the couple to enjoy.</p>
                    <ul className="check-list">
                        <li>Tailored design concept from mood board to final styling</li>
                        <li>Floral artistry, décor and planning under one creative vision</li>
                        <li>Warm, responsive coordination from consultation to celebration day</li>
                    </ul>
                </motion.article>
            </section>
            <PortfolioGrid />
            <TestimonialCarousel />
            <section className="panel section-gap social-strip">
                <h2 className="section-title">Follow Our Journey @bloomeandco</h2>
                <div className="social-grid">
                    {Array.from({ length: 6 }).map((_, i) => <article key={i} className="social-box">❤️ 1.2k<br />Fresh florals</article>)}
                </div>
            </section>
            <motion.section className="cta-banner" initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }} whileInView={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.45 }}>
                <p className="tagline gold">Ready to Begin?</p>
                <h2>Let’s create your unforgettable celebration</h2>
                <a className="btn btn-gold" href="/contact">Start Planning Your Wedding</a>
            </motion.section>
        </main>
    );
}
