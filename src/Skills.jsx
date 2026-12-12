import React from 'react';
import { translations } from './translations';
import { softwareSkills } from './data';

function Track({ title, subtitle, items, variant }) {
    return (
        <div className={`skill-track ${variant}`}>
            <h3 className="track-title">{title}</h3>
            <p className="track-sub">{subtitle}</p>
            <div className="chips">
                {items.map(item => <span key={item} className="chip" dir="auto">{item}</span>)}
            </div>
        </div>
    );
}

function Skills({ lang }) {
    const t = translations[lang].skills;
    if (!t) return null;

    return (
        <div className="skills-wrapper">
            <div className="skill-tracks">
                <Track title={t.mechTitle} subtitle={t.mechSub} items={t.mechanical} variant="mech" />
                <Track title={t.softTitle} subtitle={t.softSub} items={softwareSkills} variant="soft" />
            </div>
            <div className="skills-more">
                <span className="more-title">{t.moreTitle}</span>
                {t.strengths.map(item => <span key={item} className="chip chip-soft" dir="auto">{item}</span>)}
            </div>
        </div>
    );
}

export default Skills;
