/**
 * Contains all localized portfolio content for German and English.
 */
// export const translations = {
const translations = {
    de: {

        sidebar: {
            about: "Warum ich",
            skills: "Fähigkeiten",
            projects: "Meine Projekte",
            contact: "Kontakt"
        },

        hero: {
            designation: "Frontend-Entwicklerin",
            location: "Krefeld"
        },

        about: {
            title: "Warum ich",
            text: `
                Was mich an der Softwareentwicklung begeistert, ist die Möglichkeit, komplexe Probleme in kleine, lösbare Schritte zu zerlegen. Ich habe Freude daran, neue Technologien zu verstehen, Fehler zu analysieren und so lange an einer Lösung zu arbeiten, bis sie funktioniert.
                Als Quereinsteigerin habe ich gelernt, dass Fortschritt nicht immer geradlinig verläuft. Viele Herausforderungen haben mich Geduld, Ausdauer und strukturiertes Arbeiten gelehrt. Gerade diese Erfahrungen haben meinen Wunsch gestärkt, mich kontinuierlich weiterzuentwickeln und mein Wissen auszubauen.
                Für mich bedeutet Programmieren, jeden Tag etwas Neues zu lernen und Ideen in funktionierende Anwendungen zu verwandeln. Genau diese Kombination aus Kreativität, Logik und lebenslangem Lernen macht diesen Bereich für mich so spannend.
            `,
            subtitle: "Ich bin",
            location: "Standort Krefeld",
            remote: "Offen für Remote-Arbeit",
            relocation: "Bereit für einen Umzug",
            contactButton: "Kontaktiere mich"
        },

        skills: {
            title: "Meine Fähigkeiten",
            text: `
                Ich lerne gerne neue Technologien und arbeite mich
                selbstständig in unbekannte Themen ein. Herausforderungen
                motivieren mich, meine Fähigkeiten weiterzuentwickeln
                und kreative Lösungen zu finden.
            `,

            sideText: "Neugier und kontinuierliche Weiterentwicklung treiben mich an.",
            button: "Lass uns sprechen",
            
        },

        projects: {
            title: "Meine Arbeit",

            projectOne: {
                title: "Projekt Join",
                aboutTitle: "Über das Projekt",
                aboutText: "Eine Kanban-basierte Webanwendung zur Organisation von Aufgaben und Projekten. Nutzer können Aufgaben erstellen, Kontakte zuweisen, Kategorien verwalten und den Arbeitsfortschritt über ein interaktives Drag-and-Drop-Board verfolgen.",

                technologiesTitle: "Verwendete Technologien",
                technologies: "JavaScript, HTML, CSS, Firebase",

                learningTitle: "Das habe ich gelernt",
                learningText: "Durch dieses Teamprojekt habe ich den Umgang mit Angular und TypeScript vertieft und gelernt, größere Anwendungen strukturiert aufzubauen. Außerdem konnte ich praktische Erfahrungen mit Git, Teamarbeit und einer sauberen Komponentenstruktur sammeln.",

                github: "GitHub",
                liveTest: "Live Test",

                showMore: "Zeige mehr ▼",
                showLess: "Zeige weniger ▲"
            },

            projectTwo: {
                title: "Projekt Sharky",
                aboutTitle: "Über das Projekt",
                aboutText: "Ein browserbasiertes 2D-Spiel, das mit JavaScript und HTML5 Canvas entwickelt wurde. Der Spieler erkundet eine Unterwasserwelt, sammelt Münzen und Giftflaschen, kämpft gegen verschiedene Gegner und besiegt am Ende den Endgegner.",

                technologiesTitle: "Verwendete Technologien",
                technologies: "JavaScript, HTML5 Canvas, CSS",

                learningTitle: "Das habe ich gelernt",
                learningText: "Dieses Projekt hat meine Kenntnisse in der objektorientierten Programmierung deutlich erweitert. Ich habe gelernt, Spiellogik zu strukturieren, Animationen zu steuern, Kollisionen zu erkennen und größere JavaScript-Projekte übersichtlich zu organisieren.",

                github: "GitHub",
                liveTest: "Live Test",

                showMore: "Zeige mehr ▼",
                showLess: "Zeige weniger ▲"
            },

            projectThree: {
                title: "Projekt DA Bubble",
                aboutTitle: "Über das Projekt",
                aboutText: "Eine Chat-Anwendung, die derzeit noch aussteht. Ziel ist es, moderne Kommunikationsfunktionen mit einer klaren Architektur und einer intuitiven Benutzeroberfläche umzusetzen.",

                technologiesTitle: "Verwendete Technologien",
                technologies: "JavaScript, HTML, CSS, Firebase",

                learningTitle: "Das habe ich gelernt",
                learningText: "Im Mittelpunkt stehen eine saubere Projektstruktur, gut wartbarer Code und die Weiterentwicklung meiner Kenntnisse in der Entwicklung moderner Webanwendungen.",

                github: "GitHub",
                liveTest: "Live Test",

                showMore: "Zeige mehr ▼",
                showLess: "Zeige weniger ▲"
            },

            projectFour: {
                title: "Laufende Weiterentwicklung",
                text: "Ich erweitere kontinuierlich meine Kenntnisse über die Frontend-Entwicklung hinaus. Aktuell beschäftige ich mich mit Backend-Grundlagen, DevOps-Themen und modernen Entwicklungsprozessen, um Anwendungen ganzheitlich verstehen und entwickeln zu können.",
                button: "Lass uns Austauschen!"
            },
        },

        references: {
            title: "Referenzen",

            mobile: {
                title: "Teamplayer gesucht?",
                subtitle: "Was meine Kollegen über mich sagen"
            },

            showMore: "Mehr anzeigen",
            showLess: "Weniger anzeigen",

            referenceOne: {
                text: "Bei unserem gemeinsamen Projekt habe ich Sonja als engagierte und teamorientierte Entwicklerin kennengelernt. Unser Team konnte sich jederzeit zuverlässig auf sie verlassen. Sie arbeitet sich mit großer Eigeninitiative in neue Themen ein und bleibt hartnäckig, bis sie eine gute Lösung gefunden hat. Besonders positiv hervorzuheben ist auch ihre ausgeprägte Hilfsbereitschaft. Ich bin sehr dankbar für die gemeinsame Zusammenarbeit und würde jederzeit gerne wieder mit Sonja arbeiten.",
                name: "Anne Vollmann",
                project: "Projekt Join"
            },

            referenceTwo: {
                text: "Die Zusammenarbeit mit Sonja am „Join“-Projekt war eine großartige Erfahrung. Sie ist äußerst gut organisiert, zuverlässig und immer bereit, einzuspringen, wenn jemand aus dem Team Hilfe braucht. Dank ihrer konsequenten Konzentration konnten wir unser Projekt reibungslos zum Abschluss bringen. Ich bin wirklich dankbar für die gute Teamarbeit!",
                name: "Liane Schmuhl",
                project: "Projekt Join"
            },
        },

            contact: {
                title: "Kontakt",

                form: {
                    name: "Dein Name",
                    email: "Deine E-Mail",
                    message: "Deine Nachricht",

                    privacyBefore: "Ich habe die",
                    privacyLink: "Datenschutzerklärung",
                    privacyAfter: "gelesen und stimme der Verarbeitung meiner Daten zu.",

                    send: "Senden",
                    sending: "Senden...",
                    success: "✓ Vielen Dank!",
                    error: "Etwas ist schiefgelaufen."
                },

                info: {
                    title: "Lass uns zusammenarbeiten.",
                    text: `
                        Ich suche nach Möglichkeiten, mich als Entwicklerin
                        weiterzuentwickeln und an spannenden Projekten
                        mitzuwirken. Besonders interessieren mich moderne
                        Webanwendungen, saubere Lösungen und die Möglichkeit,
                        jeden Tag etwas Neues zu lernen.
                    `,
                    email: "E-Mail",
                    phone: "Tel"
                }
            },

        footer: {
            legalNotice: "Impressum",
            privacyPolicy: "Datenschutz",
            copyright: "© Sonja Reimann-Thanisch 2026",
            backToPortfolio: "Zurück zum Portfolio",
            legalsEmail: "E-mail: sonja.reimann.thanisch@gmail.com",
            legalsPhone: "Tel: 0178 828 65 41"
        },

        legal: {
            title: "Impressum",
            content: `
                <p>
                    Sonja Reimann-Thanisch<br>
                    Uerdinger Str. 782<br>
                    47800 Krefeld
                </p>
                </br>
                <p>
                    Telefon: 0178 8286541<br>
                    E-Mail: sonja.reimann.thanisch@gmail.com
                </p>

                <h3>Datenschutzerklärung</h3>
                <h3>Datenschutz auf einen Blick</h3>
                <p>
                    Diese Website dient der Präsentation meines Portfolios als Frontend-Entwicklerin.
                    Beim Besuch dieser Website werden nur die Daten verarbeitet, die für den technischen Betrieb,
                    die Darstellung der Inhalte und die Kontaktaufnahme erforderlich sind.
                </p>
                <p>
                    Diese Website verwendet keine Cookies, kein Tracking, keine Analyse-Tools, keinen Newsletter
                    und keine Benutzerkonten.
                </p>
                <h3>Hosting</h3>
                <p>
                    Diese Website wird über Netlify gehostet. Beim Aufruf der Website können durch den Hosting-Anbieter
                    technisch notwendige Daten verarbeitet werden. Dazu gehören zum Beispiel IP-Adresse, Zeitpunkt des Aufrufs,
                    Browserinformationen und angeforderte Dateien.
                </p>
                <p>
                    Die Verarbeitung erfolgt, um die Website sicher, stabil und fehlerfrei bereitzustellen.
                    Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
                </p>
                <p>
                    Wenn Sie mir über das Kontaktformular eine Nachricht senden, werden die von Ihnen eingegebenen Daten
                    zur Bearbeitung Ihrer Anfrage verwendet. Dazu können Name, E-Mail-Adresse und Nachrichtentext gehören.
                </p>
            `,
        },

        privacy: {
            title: "Kontaktformular",
            content: `
                <p>
                    Diese Daten werden nicht ohne Ihre Einwilligung weitergegeben. Die Verarbeitung erfolgt zur Bearbeitung
                    Ihrer Anfrage auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO oder Art. 6 Abs. 1 lit. f DSGVO.
                </p>

                <h3>GitHub und externe Links</h3>
                <p>
                    Auf dieser Website können Links zu externen Angeboten wie GitHub enthalten sein. Wenn Sie einen solchen Link
                    anklicken, verlassen Sie diese Website. Für die Verarbeitung personenbezogener Daten auf externen Seiten
                    ist der jeweilige Anbieter verantwortlich.
                </p>
                <h3>Lokale Schriftarten und Icons</h3>
                <p>
                    Die auf dieser Website verwendeten Schriftarten und Icons werden lokal eingebunden oder als lokale Bilddateien
                    genutzt. Beim Laden dieser Inhalte wird keine Verbindung zu externen Schriftanbieter-Servern hergestellt.
                </p>

                <h3>Ihre Rechte</h3>
                <p>
                    Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch
                    gegen die Verarbeitung Ihrer personenbezogenen Daten. Außerdem haben Sie das Recht, sich bei einer zuständigen
                    Datenschutzaufsichtsbehörde zu beschweren.
                </p>
                <p style="margin-top: 0;">
                    Bei Fragen zum Datenschutz können Sie sich jederzeit an mich wenden.
                </p>

                <p>Stand: 15. Juni 2026</p>
            `
        },

        validation: {
            nameRequired: "Dein Name ist erforderlich",
            emailRequired: "Deine E-Mail ist erforderlich",
            emailInvalid: "Bitte gib eine gültige E-Mail-Adresse ein.",
            messageRequired: "Deine Nachricht ist erforderlich",
            privacyRequired: "Bitte akzeptiere die Datenschutzerklärung."
        }

    },

    en: {

        sidebar: {
            about: "Why me",
            skills: "Skills",
            projects: "My Work",
            contact: "Contact"
        },

        hero: {
            designation: "Frontend Developer",
            location: "Krefeld"
        },

        about: {
            title: "Why me",
            text: `
                What excites me about software development is the opportunity to break down complex problems into small, manageable steps. I enjoy understanding new technologies, analyzing bugs, and working on a solution until it works.
                As someone who switched careers, I’ve learned that progress isn’t always a straight path. Many challenges have taught me patience, perseverance, and how to work in a structured way. It is precisely these experiences that have strengthened my desire to continuously develop myself and expand my knowledge.
                For me, programming means learning something new every day and turning ideas into working applications. It is exactly this combination of creativity, logic, and lifelong learning that makes this field so exciting to me.
        `,
            subtitle: "I am",
            location: "Located in Krefeld",
            remote: "Open to remote work",
            relocation: "Open to relocation",
            contactButton: "Contact me"
        },

        skills: {
            title: "My Skill Set",
            text: `
                I enjoy learning about new technologies and
                familiarizing myself with unfamiliar topics on my own. Challenges
                motivate me to further develop my skills
                and find creative solutions.
            `,
            sideText: "Curiosity and continuous growth are what drive me.",
            button: "Let's talk"
        },

        projects: {
            title: "My Work",

            projectOne: {
                title: "Project Join",
                aboutTitle: "About the project",
                aboutText: "A Kanban-based web application for organizing tasks and projects. Users can create tasks, assign contacts, manage categories, and track work progress using an interactive drag-and-drop board",

                technologiesTitle: "Technologies I have used",
                technologies: "JavaScript, HTML, CSS, Firebase",

                learningTitle: "What I have learned",
                learningText: "Through this team project, I deepened my understanding of Angular and TypeScript and learned how to build larger applications in a structured way. I also gained practical experience with Git, teamwork, and a clean component structure.",

                github: "GitHub",
                liveTest: "Live Test",

                showMore: "Show me more ▼",
                showLess: "Show me less ▲"
            },

            projectTwo: {
                title: "Project Sharky",
                aboutTitle: "About the project",
                aboutText: "A browser-based 2D game developed using JavaScript and HTML5 Canvas. The player explores an underwater world, collects coins and poison bottles, battles various enemies, and ultimately defeats the final boss.",

                technologiesTitle: "Technologies I have used",
                technologies: "JavaScript, HTML5 Canvas, CSS",

                learningTitle: "What I have learned",
                learningText: "This project has significantly expanded my knowledge of object-oriented programming. I've learned how to structure game logic, control animations, detect collisions, and organize larger JavaScript projects in a clear and structured way.",
                github: "GitHub",
                liveTest: "Live Test",

                showMore: "Show me more ▼",
                showLess: "Show me less ▲"
            },

            projectThree: {
                title: "Project DA Bubble",
                aboutTitle: "About the project",
                aboutText: "A chat application that is currently still in development. The goal is to implement modern communication features with a clear architecture and an intuitive user interface.",

                technologiesTitle: "Technologies I have used",
                technologies: "JavaScript, HTML, CSS, Firebase",

                learningTitle: "What I have learned",
                learningText: "The focus is on a clean project structure, code that is easy to maintain, and further developing my skills in building modern web applications.",

                github: "GitHub",
                liveTest: "Live Test",

                showMore: "Show me more ▼",
                showLess: "Show me less ▲"
            },

            projectFour: {
                title: "Ongoing Project",
                text: "I'm constantly expanding my knowledge beyond front-end development. Currently, I'm focusing on back-end fundamentals, DevOps topics, and modern development processes so that I can understand and develop applications holistically.",
                button: "Let's Talk!"
            },
        },

            references: {
                title: "References",

                mobile: {
                    title: "Looking for a team player?",
                    subtitle: "What my colleagues say about me"
                },

                showMore: "Read more",
                showLess: "Show less",

                referenceOne: {
                    text: "During our project together, I got to know Sonja as a committed and team-oriented developer. Our team could always rely on her. She takes great initiative in familiarising herself with new topics and remains persistent until she finds a good solution. Her strong willingness to help others also deserves particular mention. I am very grateful for our collaboration and would be happy to work with Sonja again at any time.",
                    name: "Anne Vollmann",
                    project: "Project Join"
                },

                referenceTwo: {
                    text: "Working with Sonja on the 'Join' project was such a great experience. She’s super organized, reliable, and always ready to jump in whenever someone on the team needs a hand. Her steady focus really helped get our project across the finish line smoothly. I'm truly grateful for the teamwork!",
                    name: "Liane Schmuhl",
                    project: "Project Join"
                },
            },

        contact: {
            title: "Contact me",

            form: {
                name: "Your name",
                email: "Your e-mail",
                message: "Your message",

                privacyBefore: "I have read the",
                privacyLink: "privacy policy",
                privacyAfter: "and agree to the processing of my data as outlined",

                send: "Send",
                sending: "Sending...",
                success: "✓ Thank you!",
                error: "Something went wrong."
            },

            info: {
                title: "Let us work together.",
                text: `
                    I'm looking for opportunities to grow as a developer
                    and to contribute to exciting projects.
                    I'm particularly interested in modern
                    web applications, clean solutions, and the chance to
                    learn something new every day.
                `,
                email: "E-mail",
                phone: "Tel"
            }
        },

        footer: {
            legalNotice: "Legal notice",
            privacyPolicy: "Privacy policy",
            copyright: "© Sonja Reimann-Thanisch 2026",
            backToPortfolio: "back to Portfolio",
            legalsEmail: "E-mail: sonja.reimann.thanisch@gmail.com",
            legalsPhone: "Tel: 0178 828 65 41"
        },


        legal: {
            title: "Legal Notice",
            content: `
                <p>
                    Sonja Reimann-Thanisch<br>
                    Uerdinger Str. 782<br>
                    47800 Krefeld
                </p>
                </br>
                <p>
                    Telephone: 0178 8286541<br>
                    Email: sonja.reimann.thanisch@gmail.com
                </p>

                <h4>Privacy Policy</h4>
                <h4>Privacy at a glance</h4>
                <p>
                    This website serves to showcase my portfolio as a front-end developer.
                    When you visit this website, only the data necessary for its technical operation,
                    the display of content and for contacting me is processed.
                </p>
                <p>
                    This website does not use cookies, tracking, analytics tools, newsletters
                    or user accounts.
                </p>
                <h4>Hosting</h4>
                <p>
                    This website is hosted via Netlify. When you access the website, the hosting provider may
                    process data that is technically necessary. This includes, for example, your IP address, the time of access,
                    browser information and the files requested.
                </p>
                <p>
                    This processing is carried out to ensure the website is provided securely, reliably and without errors.
                    The legal basis is Article 6(1)(f) of the GDPR.
                </p>
            `
        },

        privacy: {
            title: "Privacy Policy",
            content: `
                <p>
                    If you send me a message via the contact form, the data you enter
                    will be used to process your enquiry. This may include your name, email address and the text of your message.
                </p>
                <p style="margin-top: 0;">
                    This data will not be passed on without your consent. The processing is carried out to handle
                    your enquiry on the basis of Article 6(1)(b) of the GDPR or Article 6(1)(f) of the GDPR.
                </p>

                <h4>GitHub and external links</h4>
                <p>
                    This website may contain links to external services such as GitHub. If you click on such a link,
                    you will leave this website. The respective provider is responsible for the processing of personal data on external sites
                    .
                </p>
                <h4>Local fonts and icons</h4>
                <p>
                    The fonts and icons used on this website are embedded locally or used as local image files
                    . No connection is established to external font provider servers when this content is loaded.
                </p>
                                <h4>Your rights</h4>
                <p>
                    You have the right to access, rectify, erase, restrict the processing of, and object
                    to the processing of your personal data. You also have the right to lodge a complaint with a competent
                    data protection supervisory authority.
                </p>
                <p style="margin-top: 0;">
                    If you have any questions regarding data protection, please feel free to contact me at any time.
                </p>

                <p>Last updated: 15 June 2026</p>

            `
        },

        validation: {
            nameRequired: "Your name is required",
            emailRequired: "Your email is required",
            emailInvalid: "Please enter a valid email address.",
            messageRequired: "Your message is required",
            privacyRequired: "Please accept the privacy policy."
        }
    }

};

// export type Language = keyof typeof translations;