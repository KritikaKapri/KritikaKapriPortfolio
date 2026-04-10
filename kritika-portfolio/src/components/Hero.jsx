function Hero() {
    return (
        <section id="home" className="hero section">
            <div className="container hero-content">
                <p className="hero-label">Portfolio</p>

                <h1 className="hero-title">Kritika Kapri</h1>

                <p className="hero-text">
                    Software developer with a strong foundation in application development,
                    database design, and cloud technologies. I focus on building reliable,
                    scalable solutions that solve real-world problems.
                </p>

                <p className="hero-subtext">
                    This portfolio highlights selected projects that demonstrate my technical
                    skills, problem-solving approach, and ability to design and implement
                    practical systems.
                </p>

                <div className="hero-buttons">
                    <a href="#projects" className="btn btn-primary">
                        View Projects
                    </a>
                    <a href="#contact" className="btn btn-secondary">
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Hero;