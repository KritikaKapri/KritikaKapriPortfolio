import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects.js";

function Projects() {
    const [openProject, setOpenProject] = useState(null);

    const toggleImages = (id) => {
        setOpenProject(openProject === id ? null : id);
    };

    return (
        <section id="projects" className="section section-alt">
            <div className="container">
                <h2 className="section-title">Projects</h2>
                <div className="title-line"></div>

                <div className="projects-list">
                    {projects.map((project) => (
                        <article className="project-card" key={project.id}>
                            <div className="project-number">{project.id}</div>

                            <div className="project-header">
                                <h3>{project.title}</h3>

                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-title-github"
                                        aria-label={`Open GitHub repository for ${project.title}`}
                                        title="View GitHub repository"
                                    >
                                        <FaGithub />
                                    </a>
                                )}
                            </div>

                            <p className="project-subtitle">{project.subtitle}</p>

                            <div className="project-actions">
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-link primary-link"
                                    >
                                        Live Demo
                                    </a>
                                )}

                                {project.images && project.images.length > 0 && (
                                    <button
                                        type="button"
                                        className="toggle-btn"
                                        onClick={() => toggleImages(project.id)}
                                    >
                                        {openProject === project.id
                                            ? "Hide Screenshots"
                                            : "View Screenshots"}
                                    </button>
                                )}
                            </div>

                            {openProject === project.id && (
                                <div className="project-gallery">
                                    {project.images.map((image, index) => (
                                        <img
                                            key={index}
                                            src={image}
                                            alt={`${project.title} screenshot ${index + 1}`}
                                            className="project-image"
                                        />
                                    ))}
                                </div>
                            )}

                            <div className="project-block">
                                <p>{project.description}</p>
                            </div>

                            <div className="project-block">
                                <p>{project.reflection}</p>
                            </div>

                            <div className="tag-list">
                                {project.skills.map((skill, index) => (
                                    <span className="tag" key={index}>
                    {skill}
                  </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;