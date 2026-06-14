import { motion, useReducedMotion } from 'framer-motion';
import portrait from '../assets/portrait.svg';

const team = [
    ['Aisha Mehra', 'Lead Planner', 'Crafting calm timelines, refined vendor coordination and memorable celebrations.'],
    ['Rhea Shah', 'Head Florist', 'Designing lush blooms, arches and arrangements with a painterly eye.'],
    ['Naina Doshi', 'Bridal Artist', 'Luxury bridal makeup, hairstyling and glamour-ready finishing touches.'],
    ['Kunal Verma', 'Event Designer', 'Curating immersive décor, lighting and setup that feels editorial and warm.'],
];

export default function About() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <main className="page-shell page-pad">
            <section className="about-grid panel section-gap">
                <article>
                    <h1>Our Story</h1>
                    <p className="muted">Bloome & Co. began with a simple belief: weddings should feel effortless, refined and deeply personal. We bring together floral artistry, event styling, bridal grooming and planning in a seamless experience that lets every couple enjoy the moment.</p>
                </article>
                <img className="portrait-card portrait-alt" src={portrait} alt="Bloome & Co. team styling a wedding" />
            </section>
            <section className="panel section-gap">
                <h2 className="section-title">Meet the Team</h2>
                <div className="team-grid">
                    {team.map(([name, role, bio], index) => (
                        <motion.article key={name} className="team-card" initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }} whileInView={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: index * 0.06 }}>
                            <div className="avatar" />
                            <h3>{name}</h3>
                            <p className="role">{role}</p>
                            <p className="muted">{bio}</p>
                        </motion.article>
                    ))}
                </div>
            </section>
            <section className="panel section-gap">
                <h2 className="section-title">Why Choose Us</h2>
                <div className="stat-grid">
                    {['500+ Weddings', '12+ Years', '1000+ Clients', '50+ Vendors'].map((text, index) => (
                        <motion.article key={text} className="stat-card" initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }} whileInView={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.35, delay: index * 0.05 }}>
                            <strong>{text.split(' ')[0]}</strong>
                            <span>{text.replace(/^[^\s]+\s/, '')}</span>
                        </motion.article>
                    ))}
                </div>
            </section>
            <section className="panel section-gap">
                <h2 className="section-title">As Featured In</h2>
                <div className="logo-row">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="logo-pill">Feature {i + 1}</div>)}</div>
            </section>
        </main>
    );
}
