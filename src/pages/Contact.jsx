import { motion, useReducedMotion } from 'framer-motion';
import ContactForm from '../components/ContactForm';

export default function Contact() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <main className="page-shell page-pad">
            <section className="contact-grid">
                <article className="panel contact-card">
                    <h1>Contact Bloome & Co.</h1>
                    <p className="muted">We’d love to hear about your celebration and create a design concept that feels unmistakably yours.</p>
                    <div className="map-box">Find Us<br />Kolkata, West Bengal</div>
                    <ul className="contact-list">
                        <li>📞 +91 98765 43210</li>
                        <li>✉️ hello@bloomeandco.in</li>
                        <li>📍 Kolkata, West Bengal</li>
                        <li>🕒 Mon–Sun | 10 AM – 8 PM</li>
                    </ul>
                </article>
                <motion.article className="panel contact-card" initial={prefersReducedMotion ? false : { opacity: 0, x: 40 }} animate={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }} transition={{ duration: 0.45 }}>
                    <h2>Book an Enquiry</h2>
                    <ContactForm />
                </motion.article>
            </section>
        </main>
    );
}
