export default function ContactForm() {
    return (
        <form className="contact-form">
            <label>
                Name
                <input type="text" placeholder="Your name" />
            </label>
            <label>
                Email
                <input type="email" placeholder="you@example.com" />
            </label>
            <label>
                Phone
                <input type="tel" placeholder="+91 98765 43210" />
            </label>
            <label>
                Event Type
                <select defaultValue="Wedding">
                    <option>Wedding</option>
                    <option>Sangeet</option>
                    <option>Mehndi</option>
                    <option>Corporate</option>
                </select>
            </label>
            <label>
                Date
                <input type="date" />
            </label>
            <label>
                Message
                <textarea rows="4" placeholder="Tell us about your dream celebration." />
            </label>
            <button className="btn btn-primary full" type="submit">Send Enquiry</button>
        </form>
    );
}
