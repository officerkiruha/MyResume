import React from 'react';
import { translations } from './translations';

function ShowProfile({ lang }) {
    const t = translations[lang].aboutMe;
    if (!t) return null;

    return (
        <div className="profile-wrapper">
            <div className="profile-text">
                <p className="profile-lead">{t.p1}</p>
                <p>{t.p2}</p>
                <p>{t.p3}</p>
            </div>
        </div>
    );
}

export default ShowProfile;
