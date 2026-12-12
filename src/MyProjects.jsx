import React from 'react';
import { translations } from './translations';
import { projects } from './data';

function MyProjects({ lang }) {
    const text = translations[lang]?.projects;
    const linkTexts = translations[lang]?.links;

    if (!text) return null;

    return (
        <div className="projects-wrapper">
            <div className="projects-list">
                {projects.map((project, index) => (
                    <div key={project.key} className="project-card">
                        <div className="project-header">
                            <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                            <h3 className="project-title">{text[project.key].title}</h3>
                        </div>

                        <p className="project-description">{text[project.key].description}</p>

                        <div className="project-tags">
                            {project.tags.map(tag => (
                                <span key={tag} className="tag" dir="ltr">{tag}</span>
                            ))}
                        </div>

                        <div className="project-links">
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noreferrer">
                                    {linkTexts.github}
                                </a>
                            )}
                            {project.live && (
                                <a href={project.live} target="_blank" rel="noreferrer">
                                    {linkTexts.live}
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MyProjects;
