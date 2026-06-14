import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const links = ['Home', 'Services', 'Portfolio', 'About', 'Contact'];

    return (
        <header className={`nav-shell ${scrolled ? 'nav-scrolled' : ''}`}>
            <nav className="nav-wrap">
                <NavLink to="/" className="logo-mark">Bloome & Co.</NavLink>
                <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">☰</button>
                <div className={`nav-links ${open ? 'open' : ''}`}>
                    {links.map((item) => (
                        <NavLink
                            key={item}
                            to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            onClick={() => setOpen(false)}
                        >
                            {item}
                        </NavLink>
                    ))}
                    <NavLink to="/contact" className="nav-cta">Book Now</NavLink>
                </div>
            </nav>
        </header>
    );
}
