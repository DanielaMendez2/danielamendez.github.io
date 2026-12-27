const projects = [
    {
        "title": "Planificación Familiar",
        "type": "Proyecto propio · Escritorio",
        "description": "Ocho formularios para registros diarios, consolidación mensual, gestión de responsables y generación de reportes PDF.",
        "folder": "Planificacion Familiar",
        "files": [
            "Menu",
            "Formulario 1",
            "Formulario 1.1",
            "Formulario 2",
            "Formulario 2.1",
            "Formulario 3",
            "Formulario 4",
            "Formulario 5",
            "Formulario 6",
            "Formulario 7",
            "Formulario 8"
        ],
        "tags": [
            "Python",
            "PySide6",
            "SQLite",
            "ReportLab"
        ],
        "private": true,
        "mark": "PF",
        "github": "https://github.com/DanielaMendez2/planificacion-familiar"
    },
    {
        "title": "Atención de Adolescentes",
        "type": "Proyecto propio · Escritorio",
        "description": "Inscripción, tamizaje y seguimiento de adolescentes mediante formularios digitales, consultas y exportación de reportes.",
        "folder": "Atencion adolescente",
        "files": [
            "Menu",
            "Formulario 1",
            "Formulario 2",
            "Formulario 3",
            "Formulario 3.1"
        ],
        "tags": [
            "Python",
            "PySide6",
            "SQLite",
            "ReportLab"
        ],
        "private": true,
        "mark": "AA",
        "github": "https://github.com/DanielaMendez2/sistema-atencion-adolescentes"
    },
    {
        "title": "Mundo Educativo",
        "type": "Proyecto colaborativo · Android",
        "description": "Aplicación de aprendizaje infantil con lecciones, juegos, actividades interactivas y herramientas de dibujo y coloreado.",
        "folder": "Mundo Educativo",
        "files": [
            "Menu",
            "Menu secundario ",
            "menu de cada materia",
            "Menu de lecciones",
            "Leccion ",
            "Leccion 1",
            "Leccion 2",
            "Leccion 2.1",
            "Actividad",
            "Actividad 1",
            "Actividad 2",
            "Pizarra de dbujo",
            "Pizarra para colorear"
        ],
        "tags": [
            "React Native",
            "Firebase",
            "Android"
        ],
        "mark": "ME",
        "github": "https://github.com/DanielaMendez2/MundoEducativo"
    }
];

const certificates = [
    [
        "Introducción al Internet de las Cosas y Transformación Digital",
        "iot",
        "13 dic 2026",
        "Universidad Gerardo Barrios",
        "Introducción al Internet de las Cosas y Transformación Digital.pdf"
    ],
    [
        "CCNA: Redes Empresariales, Seguridad y Automatización",
        "redes",
        "24 jun 2025",
        "Universidad Gerardo Barrios",
        "CCNA Redes Empresariales Seguridad y Atomatización.pdf"
    ],
    [
        "Gestión de Amenazas Cibernéticas",
        "seguridad",
        "18 nov 2024",
        "Junior Achievement México",
        "Gestión de Amenazas Cibernéticas.pdf"
    ],
    [
        "Seguridad de Terminales",
        "seguridad",
        "15 nov 2024",
        "Junior Achievement México",
        "Seguridad de Terminales.pdf"
    ],
    [
        "Defensa de la red",
        "seguridad",
        "11 nov 2024",
        "Junior Achievement México",
        "Defensa de la red.pdf"
    ],
    [
        "Dispositivos de Red y Configuración Inicial",
        "redes",
        "9 sep 2024",
        "Junior Achievement México",
        "Dispositivos de Red y Configuración Inicial.pdf"
    ],
    [
        "CCNAv7: Introduction to Networks",
        "redes",
        "12 ago 2024",
        "Cisco Networking Academy",
        "CCNAv7 Introduction to Networks.pdf"
    ],
    [
        "Conceptos básicos de redes",
        "redes",
        "26 jul 2024",
        "Junior Achievement México",
        "Conceptos básicos de redes.pdf"
    ],
    [
        "Introducción a Ciberseguridad",
        "seguridad",
        "22 jun 2024",
        "Junior Achievement México",
        "Introducción a Ciberseguridad.pdf"
    ]
];

const pathFor = (...parts) => parts.map(encodeURIComponent).join("/");

const menu = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".navlinks");

menu?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
});

navLinks?.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menu?.setAttribute("aria-expanded", "false");
    });
});

const variants = name => [
    ...new Set([name, name.trim(), name + " ", name.replace("dbujo", "dibujo")])
];

function loadImage(img, folder, name, onResult = () => {}) {
    const token = Symbol();
    img.requestToken = token;
    img.hidden = true;
    img.removeAttribute("src");

    const extensions = [
        "jpeg", "jpg", "png", "webp",
        "JPEG", "JPG", "PNG", "WEBP"
    ];

    const candidates = variants(name).flatMap(n =>
        extensions.map(ext => pathFor(...folder.split("/"), n + "." + ext))
    );

    let i = 0;

    function next() {
        if (img.requestToken !== token) return;

        if (i === candidates.length) {
            img.hidden = true;
            img.removeAttribute("src");
            onResult(false);
            return;
        }

        img.onload = () => {
            if (img.requestToken === token) {
                img.hidden = false;
                onResult(true);
            }
        };

        img.onerror = next;
        img.src = candidates[i++];
    }

    next();
}

document.querySelectorAll("img[data-folder]").forEach(img => {
    loadImage(img, img.dataset.folder, img.dataset.name);
});

const projectGrid = document.querySelector("#project-grid");

if (projectGrid) {
    projectGrid.innerHTML = projects.map((p, i) => `
        <article class="project-card">
            <div class="project-visual">
                <span class="fallback" aria-hidden="true">${p.mark}.</span>
                <img data-project="${i}" alt="Menú del sistema ${p.title}" hidden>
            </div>
            <div class="project-body">
                <span class="label">${p.type}</span>
                <h3>${p.title}</h3>
                <p>${p.description}</p>
                <div class="tags">
                    ${p.tags.map(t => `<span>${t}</span>`).join("")}
                </div>
                <div class="card-actions">
                    <button class="small-btn gallery-button" data-index="${i}">
                        Ver capturas (${p.files.length}) ↗
                    </button>
                    <a class="text-link" rel="noopener" target="_blank"
                        href="${p.github}"
                        ${p.private ? 'title="Puede requerir iniciar sesión y tener acceso al repositorio"' : ''}>
                        GitHub ↗
                    </a>
                </div>
            </div>
        </article>
    `).join("");

    projectGrid.querySelectorAll("img[data-project]").forEach(img => {
        const p = projects[Number(img.dataset.project)];
        loadImage(img, "multimedia/" + p.folder, p.files[0]);
    });

    const dialog = document.querySelector("#gallery");
    const image = document.querySelector("#gallery-image");
    const empty = document.querySelector("#gallery-empty");

    let current = 0;
    let index = 0;

    function showSlide() {
        const p = projects[current];
        const name = p.files[index];

        document.querySelector("#gallery-title").textContent = p.title;
        document.querySelector("#gallery-caption").textContent = name.trim();
        document.querySelector("#gallery-counter").textContent =
            (index + 1) + " / " + p.files.length;

        image.alt = p.title + " — " + name.trim();
        empty.hidden = false;
        empty.textContent = "Cargando captura…";

        loadImage(image, "multimedia/" + p.folder, name, ok => {
            empty.hidden = ok;
            empty.textContent = "Captura no disponible. Comprueba la carpeta multimedia.";
        });
    }

    function shift(n) {
        index = (index + n + projects[current].files.length) %
            projects[current].files.length;
        showSlide();
    }

    projectGrid.querySelectorAll(".gallery-button").forEach(b => {
        b.addEventListener("click", () => {
            current = Number(b.dataset.index);
            index = 0;
            dialog.showModal();
            showSlide();
        });
    });

    dialog.querySelector(".close").addEventListener("click", () => dialog.close());
    dialog.querySelector(".prev").addEventListener("click", () => shift(-1));
    dialog.querySelector(".next").addEventListener("click", () => shift(1));

    dialog.addEventListener("keydown", e => {
        if (e.key === "ArrowLeft") shift(-1);
        if (e.key === "ArrowRight") shift(1);
    });

    dialog.addEventListener("click", e => {
        if (e.target === dialog) {
            const r = dialog.getBoundingClientRect();

            if (e.clientX < r.left || e.clientX > r.right ||
                e.clientY < r.top || e.clientY > r.bottom) {
                dialog.close();
            }
        }
    });
}

const certGrid = document.querySelector("#cert-grid");

if (certGrid) {
    const categories = {
        redes: "Redes informáticas",
        seguridad: "Ciberseguridad",
        iot: "Internet de las cosas"
    };

    function render(filter) {
        certGrid.innerHTML = certificates
            .filter(c => filter === "todos" || c[1] === filter)
            .map(c => `
                <article class="panel cert-card">
                    <p class="cert-date">${c[2]}</p>
                    <span class="label">${categories[c[1]]}</span>
                    <h3>${c[0]}</h3>
                    <p class="issuer">${c[3]} · Cisco Networking Academy</p>
                    <a class="text-link" target="_blank" rel="noopener"
                        href="${pathFor("multimedia", "Certificados", c[4])}">
                        Ver certificado PDF ↗
                    </a>
                </article>
            `).join("");
    }

    document.querySelectorAll(".filter").forEach(b => {
        b.addEventListener("click", () => {
            document.querySelectorAll(".filter").forEach(x => {
                x.classList.toggle("active", x === b);
                x.setAttribute("aria-pressed", String(x === b));
            });

            render(b.dataset.filter);
        });
    });

    render("todos");
}
