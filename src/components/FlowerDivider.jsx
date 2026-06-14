export default function FlowerDivider() {
    return (
        <div className="flower-divider" aria-hidden="true">
            <svg viewBox="0 0 1200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 60 C180 0 250 120 420 60 C590 0 660 120 840 60 C980 15 1080 45 1200 15" stroke="var(--champagne)" strokeWidth="3" />
                <path d="M120 70 C260 30 330 95 420 70 C500 47 590 95 680 70 C760 47 850 95 940 70" stroke="var(--gold)" strokeWidth="2" opacity="0.7" />
                <circle cx="180" cy="60" r="10" fill="var(--deep-rose)" opacity="0.35" />
                <circle cx="470" cy="58" r="8" fill="var(--gold)" opacity="0.55" />
                <circle cx="760" cy="62" r="9" fill="var(--sage)" opacity="0.45" />
                <circle cx="1040" cy="40" r="11" fill="var(--deep-rose)" opacity="0.35" />
            </svg>
        </div>
    );
}
