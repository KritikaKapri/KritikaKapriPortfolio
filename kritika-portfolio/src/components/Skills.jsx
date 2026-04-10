import { FaCode, FaDatabase, FaStar } from "react-icons/fa";

function Skills() {
    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <h2 className="section-title">Skills</h2>
                <div className="title-line"></div>

                <div className="skills-grid">
                    <div className="skill-box pink-box">
                        <div className="big-icon">
                            <FaCode />
                        </div>
                        <h3>Programming Languages</h3>
                        <ul>
                            <li>C#</li>
                            <li>JavaScript</li>
                            <li>SQL</li>
                        </ul>
                    </div>

                    <div className="skill-box purple-box">
                        <div className="big-icon">
                            <FaDatabase />
                        </div>
                        <h3>Technologies</h3>
                        <ul>
                            <li>React</li>
                            <li>Next.js</li>
                            <li>AWS</li>
                            <li>PostgreSQL</li>
                            <li>Git</li>
                            <li>Contentful</li>
                        </ul>
                    </div>

                    <div className="skill-box peach-box">
                        <div className="big-icon">
                            <FaStar />
                        </div>
                        <h3>Other Skills</h3>
                        <ul>
                            <li>Problem Solving</li>
                            <li>Database Design</li>
                            <li>System Analysis</li>
                            <li>Requirements Gathering</li>
                            <li>Documentation</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Skills;