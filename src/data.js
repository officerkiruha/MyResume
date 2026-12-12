// Facts that are the same in every language. Text that needs translating lives in translations.js.
const base = import.meta.env.BASE_URL;

export const contact = {
    phone: '054-4507747',
    phoneHref: 'tel:+972544507747',
    email: 'kirillkovalchukstudy@gmail.com',
    linkedin: 'https://www.linkedin.com/in/kirill-kovalchuk-84462520b/',
    github: 'https://github.com/officerkiruha',
    cv: `${base}Kirill_Kovalchuk_CV.pdf`,
};

export const softwareSkills = [
    'C#', 'Python', 'C / C++', 'JavaScript', 'Node.js', 'Express', 'React', 'HTML / CSS',
    'SQL', 'MongoDB', 'PHP', 'Git & GitHub', 'GitHub Actions', 'Docker', 'Linux',
    'Oracle Cloud', 'Arduino', 'ESP8266',
];

// Order = order on the page. `key` matches translations[lang].projects[key].
// `live` = a URL where the project really runs. `wakes: true` = it sits on a free Render server that sleeps,
// so the card shows a "first load may take ~30 seconds" note under the buttons.
// `privateRepo: true` = the code is kept private on purpose: the card says so instead of showing a GitHub button.
export const projects = [
    { key: 'escape', tags: ['C/C++', 'ESP8266', 'IoT'], github: 'https://github.com/officerkiruha/EscapeRoom' },
    { key: 'tasks', tags: ['Node.js', 'Express', 'MVC'], github: 'https://github.com/officerkiruha/ToDoList2', live: 'https://task-manager-eysy.onrender.com/', wakes: true },
    { key: 'game', tags: ['JavaScript', 'HTML', 'CSS'], github: 'https://github.com/officerkiruha/Summer-Project', live: 'https://officerkiruha.github.io/Summer-Project/' },
    { key: 'portfolio', tags: ['React', 'Vite', 'i18n'], github: 'https://github.com/officerkiruha/MyResume', live: 'https://officerkiruha.github.io/MyResume/' },
    { key: 'projects', tags: ['Node.js', 'Express', 'HTML'], github: 'https://github.com/officerkiruha/NodeJSPRSummer', live: 'https://project-manager-nk7p.onrender.com/', wakes: true },
    { key: 'students', tags: ['Node.js', 'Express', 'MongoDB', 'Docker', 'Jest'], privateRepo: true },
];
