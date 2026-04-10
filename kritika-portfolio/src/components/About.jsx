import { FaCode, FaDatabase, FaCloud, FaLaptopCode, FaUsers } from "react-icons/fa";

function About() {
    return (
        <section id="about" className="section about-section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="title-line"></div>

                <div className="about-grid">
                    <div className="about-left">
                        <div className="about-card">
                            <p>
                                I am a recent graduate from Durham College’s Computer Programming
                                and Analysis program. Throughout my studies, I developed experience
                                in software development, database design, and cloud technologies.
                            </p>
                        </div>

                        <div className="about-card">
                            <p>
                                My strengths include problem solving, analytical thinking, and
                                working both independently and collaboratively on technical projects.
                            </p>
                        </div>
                    </div>

                    <div className="about-right">
                        <div className="skills-card">
                            <h3>Technical Skills</h3>

                            <div className="skill-item">
                                <span className="icon-box"><FaCode /></span>
                                <span>C# / JavaScript</span>
                            </div>

                            <div className="skill-item">
                                <span className="icon-box"><FaDatabase /></span>
                                <span>SQL / PostgreSQL</span>
                            </div>

                            <div className="skill-item">
                                <span className="icon-box"><FaDatabase /></span>
                                <span>Database Design</span>
                            </div>

                            <div className="skill-item">
                                <span className="icon-box"><FaCloud /></span>
                                <span>AWS Cloud Services</span>
                            </div>

                            <div className="skill-item">
                                <span className="icon-box"><FaLaptopCode /></span>
                                <span>Web Development (React / Next.js)</span>
                            </div>

                            <div className="skill-item">
                                <span className="icon-box"><FaUsers /></span>
                                <span>Team Collaboration</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;