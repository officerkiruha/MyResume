import React from 'react';
import { translations } from './translations';

function Journey({ lang }) {
    const steps = translations[lang].journey;
    if (!steps) return null;

    return (
        <ol className="timeline">
            {steps.map(step => (
                <li key={step.period + step.title} className={`timeline-item${step.current ? ' current' : ''}`}>
                    <span className="timeline-period">{step.period}</span>
                    <h3 className="timeline-title">{step.title}</h3>
                    <p className="timeline-place">{step.place}</p>
                    <p className="timeline-text">{step.text}</p>
                </li>
            ))}
        </ol>
    );
}

export default Journey;
