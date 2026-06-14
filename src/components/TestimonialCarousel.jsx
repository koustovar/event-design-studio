import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const testimonials = [
    {
        quote: 'Every detail felt like poetry — from the floral canopy to the final candlelight. It was pure magic.',
        name: 'Ananya & Rohan',
    },
    {
        quote: 'The team made our engagement and wedding feel effortless, elegant and deeply personal.',
        name: 'Meera & Arjun',
    },
    {
        quote: 'A dream team of planners, florists and stylists. Our guests still talk about the ambience.',
        name: 'Priya & Kunal',
    },
];

export default function TestimonialCarousel() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setIndex((prev) => (prev + 1) % testimonials.length), 3500);
        return () => clearInterval(t);
    }, []);

    return (
        <section className="panel section-gap">
            <h2 className="section-title">Client Love</h2>
            <motion.article
                key={testimonials[index].name}
                className="testimonial-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
            >
                <div className="quote-mark">“</div>
                <p className="quote-text">{testimonials[index].quote}</p>
                <p className="quote-name">— {testimonials[index].name}</p>
            </motion.article>
        </section>
    );
}
