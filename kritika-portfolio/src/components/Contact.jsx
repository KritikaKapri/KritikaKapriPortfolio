import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

function Contact() {
    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <h2 className="section-title light-title">Get In Touch</h2>
                <div className="title-line light-line"></div>

                <div className="contact-card">
                    <h3>Kritika Kapri</h3>
                    <p>Computer Programming and Analysis Graduate</p>
                    <p>Durham College</p>

                    <div className="contact-buttons">
                        <a href="mailto:kritikakapri8@gmail.com" className="contact-btn">
                            <FaEnvelope /> Email
                        </a>

                        <a
                            href="https://www.linkedin.com"
                            target="_blank"
                            rel="noreferrer"
                            className="contact-btn"
                        >
                            <FaLinkedin /> LinkedIn
                        </a>

                        <a
                            href="https://github.com/KritikaKapri"
                            target="_blank"
                            rel="noreferrer"
                            className="contact-btn"
                        >
                            <FaGithub /> GitHub
                        </a>
                    </div>
                </div>

                <footer className="footer">
                    <p>© 2026 Kritika Kapri. All rights reserved.</p>
                </footer>
            </div>
        </section>
    );
}

export default Contact;