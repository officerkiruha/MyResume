import React from 'react';
import { translations } from './translations';
import { contact } from './data';

function MyContacts({ lang }) {
    const t = translations[lang].contactData;

    if (!t) return null;

    return (
        <div className="contact-wrapper">
            <p className="contact-text">{t.text}</p>

            <div className="contact-details">
                <p><strong>{t.phoneStr}</strong> <a href={contact.phoneHref} dir="ltr">{contact.phone}</a></p>
                <p><strong>{t.emailStr}</strong> <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
            </div>

            <div className="contact-buttons">
                <a href={`mailto:${contact.email}`} className="contact-btn">{t.btnText}</a>
                <a href={contact.cv} download className="secondary-btn">{t.cvBtn} ↓</a>
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="secondary-btn">LinkedIn ↗</a>
                <a href={contact.github} target="_blank" rel="noreferrer" className="secondary-btn">GitHub ↗</a>
            </div>
        </div>
    );
}

export default MyContacts;
