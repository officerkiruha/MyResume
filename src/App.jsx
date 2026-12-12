import React, { useState, useEffect } from 'react';
import ShowProfile from './ShowProfile';
import Skills from './Skills';
import Journey from './Journey';
import MyProjects from './MyProjects';
import MyContacts from './MyContacts';
import { translations } from './translations';
import { contact } from './data';
import './index.css';

const SECTIONS = ['home', 'about', 'skills', 'journey', 'work', 'contact'];

function App() {
    const [lang, setLang] = useState('en');
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
    }, [lang]);

    const t = translations[lang];

    if (!t) return null;

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="app-container">
            <nav className="navbar">
                <div className="nav-inner">
                    <a href="#home" className="brand" onClick={closeMenu} aria-label={`${t.hero.title1} ${t.hero.title2}`}>KK</a>

                    <ul id="nav-links" className={`nav-links${menuOpen ? ' open' : ''}`}>
                        {SECTIONS.map(id => (
                            <li key={id}><a href={`#${id}`} onClick={closeMenu}>{t.nav[id]}</a></li>
                        ))}
                    </ul>

                    <div className="lang-switcher">
                        <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
                        <button className={lang === 'he' ? 'active' : ''} onClick={() => setLang('he')}>HE</button>
                        <button className={lang === 'ru' ? 'active' : ''} onClick={() => setLang('ru')}>RU</button>
                    </div>

                    <button
                        className={`menu-toggle${menuOpen ? ' open' : ''}`}
                        aria-label={t.nav.menu}
                        aria-expanded={menuOpen}
                        aria-controls="nav-links"
                        onClick={() => setMenuOpen(open => !open)}
                    >
                        <span></span><span></span><span></span>
                    </button>
                </div>
            </nav>

            <main>
                <section id="home" className="hero-section">
                    <div className="hero-content">
                        <h1 className="main-title">
                            {t.hero.title1} <span>{t.hero.title2}</span>
                        </h1>

                        <p className="tagline">{t.hero.tagline}</p>

                        <div className="hero-description">
                            <p dangerouslySetInnerHTML={{ __html: t.hero.description }}></p>
                        </div>

                        <div className="hero-buttons">
                            <a href="#work" className="primary-btn">{t.hero.btnWork}</a>
                            <a href={contact.cv} download className="secondary-btn">{t.hero.btnCv} ↓</a>
                            <a href="#contact" className="secondary-btn">{t.hero.btnContact}</a>
                        </div>
                    </div>
                </section>

                <section id="about" className="section-container">
                    <h2 className="section-heading">{t.sections.about}</h2>
                    <ShowProfile lang={lang} />
                </section>

                <section id="skills" className="section-container">
                    <h2 className="section-heading">{t.sections.skills}</h2>
                    <Skills lang={lang} />
                </section>

                <section id="journey" className="section-container">
                    <h2 className="section-heading">{t.sections.journey}</h2>
                    <Journey lang={lang} />
                </section>

                <section id="work" className="section-container">
                    <h2 className="section-heading">{t.sections.work}</h2>
                    <MyProjects lang={lang} />
                </section>

                <section id="contact" className="section-container">
                    <h2 className="section-heading">{t.sections.contact}</h2>
                    <MyContacts lang={lang} />
                </section>
            </main>
        </div>
    );
}

export default App;
