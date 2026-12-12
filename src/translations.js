export const translations = {
    en: {
        nav: { home: "Home", about: "About", skills: "Skills", journey: "Journey", work: "Work", contact: "Contact", menu: "Menu" },
        hero: {
            title1: "Kirill",
            title2: "Kovalchuk",
            tagline: "PDM · Software Development",
            description: "A <strong>Practical Engineer in Autotech</strong> who combines hands-on <strong>mechanical</strong> know-how with <strong>software</strong>. PDM Specialist at QMD, Practical Software Engineering student, building full-stack and IoT projects.",
            btnWork: "Explore Projects",
            btnCv: "Download CV",
            btnContact: "Let's Talk"
        },
        sections: { about: "About Me", skills: "Skills", journey: "My Journey", work: "Selected Work", contact: "Get In Touch" },
        aboutMe: {
            p1: "Hi, I'm Kirill, 29 years old, living in Tiberias.",
            p2: "I'm a Practical Engineer in Autotech, a graduate of Kadoorie. Since 2021 I've worked at QMD, a medical device manufacturer: I started in the warehouse and in 2023 was promoted to the engineering department as a PDM Specialist. Today I manage drawing files in SolidWorks PDM, create and review technical drawings in SolidWorks and AutoCAD, build part numbers (P/Ns) and maintain item data, BOMs and routing in Priority ERP.",
            p3: "Alongside work I'm studying Practical Software Engineering at Kinneret Academic College, building full-stack web apps with Node.js and React and IoT projects with ESP8266 and Arduino. Understanding both the physical product and the code is what I bring to a team."
        },
        skills: {
            mechTitle: "Mechanical & Engineering",
            mechSub: "Drawings, documentation and production data",
            softTitle: "Software & DevOps",
            softSub: "Languages, frameworks and tools",
            moreTitle: "Also",
            mechanical: ["SolidWorks", "SolidWorks PDM", "AutoCAD", "Technical drawing", "Drawing review", "BOM", "ECO", "Part numbers (P/N)", "Priority ERP", "SAP", "Adobe Illustrator", "Engines & gearboxes", "Hydraulics", "Pneumatics", "Electrical systems"],
            strengths: ["Team leadership", "Preventive maintenance", "Inventory management", "Hebrew · Russian · English"]
        },
        journey: [
            { period: "2016 – 2018", title: "Practical Engineer, Autotech", place: "Kadoorie", text: "Vehicle and mechanical systems." },
            { period: "2021 – 2023", title: "Warehouse Worker", place: "QMD", text: "Prepared customer orders for air and sea shipments." },
            { period: "2023 – Now", title: "PDM Specialist", place: "QMD", text: "Promoted to the engineering department: SolidWorks PDM, technical drawings, ECOs, BOMs and routing in Priority ERP, technical mentor for the offshore team.", current: true },
            { period: "2024 – 2027", title: "Practical Engineer, Software Engineering", place: "Kinneret Academic College", text: "C#, Python, C/C++, JavaScript, Node.js, SQL, MongoDB, information security, software testing, Linux, DevOps.", current: true }
        ],
        projects: {
            escape: { title: "EscapeRoom IoT Lock System", description: "An electronic locking system for an escape room, built on ESP8266. Combines hardware programming in C/C++ with a remote web-based control interface." },
            tasks: { title: "Task & Category Manager", description: "A full-stack task management system built with Node.js and Express. Features user authentication, category-based task organization and an MVC architecture." },
            game: { title: "2D Web-Based Adventure Game", description: "A 2D browser game built entirely from scratch. Features a tile-based map system, custom collision detection, sprite animations and integrated audio management." },
            portfolio: { title: "Personal Portfolio", description: "This site: a single-page React + Vite application in English, Hebrew and Russian, deployed to GitHub Pages." },
            projects: { title: "Project Manager", description: "A server-side web application for managing and displaying development projects. Built with Node.js and Express, with modular routing and a clean separation of concerns." },
            students: { title: "Students App", description: "A full-stack app for managing the students in a class: an Express 5 REST API with Zod validation and MongoDB (Docker locally, Atlas in the cloud), tested with Jest and Supertest and checked by GitHub Actions CI." }
        },
        contactData: { text: "Feel free to reach out for collaborations, opportunities, or just a quick chat!", phoneStr: "Phone:", emailStr: "Email:", btnText: "Send Email", cvBtn: "Download CV" },
        links: { github: "GitHub ↗", live: "Live site ↗", privateRepo: "Private repository", wakeNote: "Hosted on a free server: the first load may take ~30 seconds." }
    },

    he: {
        nav: { home: "ראשי", about: "עליי", skills: "כישורים", journey: "המסלול שלי", work: "עבודות", contact: "צור קשר", menu: "תפריט" },
        hero: {
            title1: "קיריל",
            title2: "קובלצ'וק",
            tagline: "PDM · פיתוח תוכנה",
            description: "<strong>הנדסאי אוטוטק</strong> שמשלב ידע <strong>מכני</strong> מעשי עם <strong>פיתוח תוכנה</strong>. מומחה PDM ב-QMD, סטודנט להנדסאות תוכנה, ובונה פרויקטי Full-Stack ו-IoT.",
            btnWork: "צפה בפרויקטים",
            btnCv: "הורד קורות חיים",
            btnContact: "בואו נדבר"
        },
        sections: { about: "קצת עליי", skills: "כישורים", journey: "המסלול שלי", work: "פרויקטים נבחרים", contact: "יצירת קשר" },
        aboutMe: {
            p1: "היי, אני קיריל, בן 29, מתגורר בטבריה.",
            p2: "אני הנדסאי אוטוטק, בוגר כדורי. מאז 2021 אני עובד ב-QMD, חברה לייצור מכשור רפואי: התחלתי במחסן, ובשנת 2023 קודמתי למחלקת ההנדסה כמומחה PDM. כיום אני מנהל קבצי שרטוטים ב-SolidWorks PDM, יוצר ובודק שרטוטים טכניים ב-SolidWorks וב-AutoCAD, בונה מק\"טים (P/N) ומתחזק נתוני פריטים, עצי מוצר (BOM) ומסלולי ייצור ב-Priority.",
            p3: "במקביל לעבודה אני לומד הנדסאות תוכנה במכללה האקדמית כנרת, ובונה אפליקציות Full-Stack עם Node.js ו-React ופרויקטי IoT עם ESP8266 ו-Arduino. ההבנה גם במוצר הפיזי וגם בקוד היא מה שאני מביא לצוות."
        },
        skills: {
            mechTitle: "מכניקה והנדסה",
            mechSub: "שרטוטים, תיעוד ונתוני ייצור",
            softTitle: "תוכנה ו-DevOps",
            softSub: "שפות, פריימוורקים וכלים",
            moreTitle: "ועוד",
            mechanical: ["SolidWorks", "SolidWorks PDM", "AutoCAD", "שרטוט טכני", "בקרת שרטוטים", "עץ מוצר (BOM)", "שינויים הנדסיים (ECO)", "בניית מק\"טים (P/N)", "Priority ERP", "SAP", "Adobe Illustrator", "מנועים ותיבות הילוכים", "הידראוליקה", "פנאומטיקה", "מערכות חשמל"],
            strengths: ["הובלת צוות", "אחזקה מונעת", "ניהול מלאי", "עברית · רוסית · אנגלית"]
        },
        journey: [
            { period: "2016 – 2018", title: "הנדסאי אוטוטק", place: "כדורי", text: "מערכות רכב ומערכות מכניות." },
            { period: "2021 – 2023", title: "עובד מחסן", place: "QMD", text: "הכנת הזמנות לקוחות למשלוחים אוויריים וימיים." },
            { period: "2023 – היום", title: "מומחה PDM", place: "QMD", text: "קידום למחלקת ההנדסה: SolidWorks PDM, שרטוטים טכניים, שינויים הנדסיים (ECO), עצי מוצר ומסלולי ייצור ב-Priority, וחונכות טכנית לצוות בחו״ל.", current: true },
            { period: "2024 – 2027", title: "הנדסאי תוכנה", place: "המכללה האקדמית כנרת", text: "C#, Python, C/C++, JavaScript, Node.js, SQL, MongoDB, אבטחת מידע, בדיקות תוכנה, Linux, DevOps.", current: true }
        ],
        projects: {
            escape: { title: "מערכת נעילה חכמה לחדר בריחה", description: "מערכת נעילה אלקטרונית לחדר בריחה, מבוססת ESP8266. משלבת תכנות חומרה ב-C/C++ עם ממשק שליטה מרחוק מבוסס רשת." },
            tasks: { title: "מערכת לניהול משימות וקטגוריות", description: "מערכת Full-Stack לניהול משימות שנבנתה עם Node.js ו-Express. כוללת אימות משתמשים, ארגון משימות לפי קטגוריות וארכיטקטורת MVC." },
            game: { title: "משחק הרפתקאות דו-ממדי", description: "משחק דפדפן דו-ממדי שנבנה לחלוטין מאפס. כולל מערכת מפות, זיהוי התנגשויות מותאם אישית, אנימציות ספרייט וניהול אודיו משולב." },
            portfolio: { title: "פורטפוליו אישי", description: "האתר הזה: אפליקציית עמוד יחיד ב-React ו-Vite בעברית, באנגלית וברוסית, שמתפרסמת ב-GitHub Pages." },
            projects: { title: "מערכת לניהול פרויקטים", description: "אפליקציית צד-שרת לניהול והצגת פרויקטי פיתוח. נבנתה עם Node.js ו-Express, וכוללת ניתוב מודולרי וארכיטקטורת תוכנה נקייה." },
            students: { title: "מערכת ניהול סטודנטים", description: "אפליקציית Full-Stack לניהול הסטודנטים בכיתה: REST API ב-Express 5 עם בדיקת נתונים ב-Zod ו-MongoDB (ב-Docker מקומית וב-Atlas בענן), עם בדיקות Jest ו-Supertest ו-CI ב-GitHub Actions." }
        },
        contactData: { text: "מוזמנים ליצור קשר לשיתופי פעולה, הצעות עבודה או סתם שיחה קצרה!", phoneStr: "טלפון:", emailStr: "אימייל:", btnText: "שלח הודעה", cvBtn: "הורד קורות חיים" },
        links: { github: "GitHub ↗", live: "לאתר החי ↗", privateRepo: "מאגר קוד פרטי", wakeNote: "מאוחסן בשרת חינמי: הטעינה הראשונה עשויה לקחת כ-30 שניות." }
    },

    ru: {
        nav: { home: "Главная", about: "Обо мне", skills: "Навыки", journey: "Путь", work: "Работы", contact: "Контакты", menu: "Меню" },
        hero: {
            title1: "Кирилл",
            title2: "Ковальчук",
            tagline: "PDM · Разработка ПО",
            description: "<strong>Инженер-практик по автотехнике</strong>, совмещающий практические знания <strong>механики</strong> и <strong>программирование</strong>. Специалист PDM в QMD, студент практической программной инженерии, создаю Full-Stack и IoT проекты.",
            btnWork: "Мои проекты",
            btnCv: "Скачать резюме",
            btnContact: "Связаться"
        },
        sections: { about: "Обо мне", skills: "Навыки", journey: "Мой путь", work: "Избранные работы", contact: "Связаться со мной" },
        aboutMe: {
            p1: "Привет, я Кирилл, мне 29 лет, живу в Тверии.",
            p2: "Я инженер-практик по автотехнике, выпускник колледжа Кадури. С 2021 года работаю в QMD, компании по производству медицинского оборудования: начинал на складе, а в 2023 году был переведён в инженерный отдел на должность специалиста PDM. Сегодня я веду чертёжные файлы в SolidWorks PDM, создаю и проверяю технические чертежи в SolidWorks и AutoCAD, создаю номера изделий (P/N) и поддерживаю данные изделий, спецификации (BOM) и технологические маршруты в Priority ERP.",
            p3: "Параллельно с работой я изучаю практическую программную инженерию в академическом колледже Кинерет: создаю Full-Stack веб-приложения на Node.js и React и IoT-проекты на ESP8266 и Arduino. Понимание и физического изделия, и кода — это то, что я приношу в команду."
        },
        skills: {
            mechTitle: "Механика и инженерия",
            mechSub: "Чертежи, документация и производственные данные",
            softTitle: "Программирование и DevOps",
            softSub: "Языки, фреймворки и инструменты",
            moreTitle: "Также",
            mechanical: ["SolidWorks", "SolidWorks PDM", "AutoCAD", "Технические чертежи", "Проверка чертежей", "Спецификации (BOM)", "Изменения (ECO)", "Номера изделий (P/N)", "Priority ERP", "SAP", "Adobe Illustrator", "Двигатели и КПП", "Гидравлика", "Пневматика", "Электросистемы"],
            strengths: ["Руководство командой", "Профилактическое обслуживание", "Управление запасами", "Иврит · Русский · Английский"]
        },
        journey: [
            { period: "2016 – 2018", title: "Практический инженер, автотехника", place: "Кадури", text: "Автомобильные и механические системы." },
            { period: "2021 – 2023", title: "Работник склада", place: "QMD", text: "Подготовка заказов клиентов к авиа- и морским отправкам." },
            { period: "2023 – сейчас", title: "Специалист PDM", place: "QMD", text: "Перевод в инженерный отдел: SolidWorks PDM, технические чертежи, ECO, спецификации и маршруты в Priority ERP, технический наставник для зарубежной команды.", current: true },
            { period: "2024 – 2027", title: "Практический инженер, программная инженерия", place: "Академический колледж Кинерет", text: "C#, Python, C/C++, JavaScript, Node.js, SQL, MongoDB, информационная безопасность, тестирование ПО, Linux, DevOps.", current: true }
        ],
        projects: {
            escape: { title: "Умный замок IoT для квест-комнаты", description: "Электронная система блокировки для квест-комнаты на базе ESP8266. Объединяет программирование оборудования на C/C++ с удалённым веб-интерфейсом управления." },
            tasks: { title: "Менеджер задач и категорий", description: "Full-Stack система управления задачами на Node.js и Express: аутентификация пользователей, организация задач по категориям и архитектура MVC." },
            game: { title: "2D браузерная приключенческая игра", description: "2D-браузерная игра, разработанная с нуля. Включает систему карт на основе тайлов, собственную физику столкновений, спрайтовые анимации и управление звуком." },
            portfolio: { title: "Личное портфолио", description: "Этот сайт: одностраничное приложение на React и Vite на английском, иврите и русском, опубликованное на GitHub Pages." },
            projects: { title: "Менеджер проектов", description: "Серверное веб-приложение для управления и отображения проектов разработки. Создано на Node.js и Express, с модульной маршрутизацией и чётким разделением ответственности." },
            students: { title: "Приложение «Студенты»", description: "Full-Stack приложение для управления студентами в классе: REST API на Express 5 с проверкой данных Zod и MongoDB (Docker локально, Atlas в облаке), тесты Jest и Supertest, CI в GitHub Actions." }
        },
        contactData: { text: "Буду рад обсудить профессиональные возможности, участие в новых проектах и карьерные предложения.", phoneStr: "Телефон:", emailStr: "Email:", btnText: "Отправить письмо", cvBtn: "Скачать резюме" },
        links: { github: "GitHub ↗", live: "Открыть сайт ↗", privateRepo: "Закрытый репозиторий", wakeNote: "Бесплатный сервер: первая загрузка может занять ~30 секунд." }
    }
};
