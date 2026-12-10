
// =====================================
// TERMINAL INTERATIVO
// =====================================

const commands = {

    sobre: [
        "Nome: Alice Vicente",
        "Origem: programação para games",
        "Caminho atual: desenvolvimento web"
    ],

    stacks: [
        "Web: HTML, CSS, JavaScript e React",
        "Games: C++, Java e Lua",
        "Status: em constante evolução"
    ],

    formacao: [
        "Desenvolvimento web: em formação",
        "Formação: programação para games",
        "Linguagens: C++, Java e Lua"
    ],

    clear: []
};

const output = document.getElementById("terminal-output");
const commandText = document.getElementById("command");

const terminalButtons = document.querySelectorAll(
    ".terminal-buttons button"
);

let typingTimer;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function typeText(text) {

    if (!output) return;

    clearInterval(typingTimer);

    output.textContent = "";

    if (reducedMotion || !text) {
        output.textContent = text;
        return;
    }

    let index = 0;

    typingTimer = setInterval(() => {

        output.textContent = text.slice(0, ++index);

        if (index >= text.length) {
            clearInterval(typingTimer);
        }

    }, 18);
}

if (output && commandText) {
    terminalButtons.forEach(button => {

        button.addEventListener("click", () => {

            terminalButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const command = button.dataset.command;
            const commandOutput = commands[command];

            if (!commandOutput) return;

            commandText.textContent = command;
            typeText(commandOutput.join("\n"));

        });

    });
}

// =====================================
// TECNOLOGIAS
// Nome | Ícone | Cor do hover
// =====================================

const categories = [

    {
        title: "Desenvolvimento",

        icon: "</>",

        description:
            "Tecnologias para criação de interfaces e aplicações web.",

        technologies: [

            ["PHP", "php-plain", "#8993be"],

            ["JavaScript", "javascript-plain", "#f7df1e"],

            ["HTML5", "html5-plain", "#e34f26"],

            ["CSS3", "css3-plain", "#1572b6"],

            ["Symfony", "symfony-original", "#e0e0e0"],

            ["Composer", "composer-line", "#c6a46c"],

            ["npm", "npm-original-wordmark", "#cb3837"],

            ["Node.js", "nodejs-plain", "#68a063"],

            ["Express", "express-original", "#d4d4d4"],

            ["NestJS", "nestjs-original", "#e0234e"],

            ["Discord.js", "discordjs-plain", "#5865f2"],

            ["Socket.IO", "socketio-original", "#eeeeee"],

            ["jQuery", "jquery-plain", "#0769ad"],

            ["WordPress", "wordpress-plain", "#21759b"],

            ["React", "react-original", "#61dafb"]
        ]
    },

    {
        title: "Game Development",

        icon: "◇",

        description:
            "Linguagens que fazem parte da minha formação em programação de games.",

        technologies: [

            ["C++", "cplusplus-plain", "#659ad2"],

            ["Java", "java-plain", "#f89820"],

            ["Lua", "lua-plain", "#8888ff"]
        ]
    },

    {
        title: "Infra & DevOps",

        icon: "{ }",

        description:
            "Ambientes de desenvolvimento, servidores, deploys e automação.",

        technologies: [

            ["Linux", "linux-plain", "#fcc624"],

            ["Ubuntu", "ubuntu-plain", "#e95420"],

            ["Debian", "debian-plain", "#d70a53"],

            ["Docker", "docker-plain", "#2496ed"],

            ["Nginx", "nginx-original", "#009639"],

            ["Apache", "apache-plain", "#d22128"],

            ["Netlify", "netlify-plain", "#00c7b7"],

            ["Bash", "bash-plain", "#89e051"],

            ["GitHub Actions", "githubactions-plain", "#2088ff"]
        ]
    },

    {
        title: "Databases",

        icon: "▤",

        description:
            "Bancos de dados relacionais e não relacionais.",

        technologies: [

            ["MySQL", "mysql-original", "#4479a1"],

            ["MariaDB", "mariadb-original", "#c49a78"],

            ["PostgreSQL", "postgresql-plain", "#6699cc"],

            ["Supabase", "supabase-plain", "#3ecf8e"],

            ["MongoDB", "mongodb-plain", "#47a248"]
        ]
    },

   
{
    title: "Ferramentas",

    icon: "git",

    description:
        "Ferramentas para projetar, testar e desenvolver com qualidade.",

    technologies: [

        ["VSCode", "vscode-plain", "#007acc"],

        ["PHPStorm", "phpstorm-plain", "#a855f7"],

        ["Postman", "postman-plain", "#ff6c37"],

        ["Figma", "figma-plain", "#f24e1e"],

        ["Photoshop", "photoshop-plain", "#31a8ff"],

        ["Notion", "notion-plain", "#ffffff"],

        ["Trello", "trello-plain", "#0079bf"],

        ["cPanel", "cpanel-original", "#ff6c2c"],

        ["CodePen", "codepen-original", "#ffffff"]

    ]
}

];

// =====================================
// GERAR O PAINEL AUTOMATICAMENTE
// =====================================

const panel = document.getElementById("stacks-panel");

if (panel) {

categories.forEach(category => {

    const group = document.createElement("article");

    group.className = "stack-group";

    const header = document.createElement("div");
    header.className = "group-header";

    const title = document.createElement("h2");
    title.textContent = category.title;

  
    const categoryIcons = {

          "Desenvolvimento": `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-linecap="round"
             stroke-linejoin="round">

            <path d="m8 6-6 6 6 6"/>
            <path d="m16 6 6 6-6 6"/>
            <path d="m14 3-4 18"/>

        </svg>
    `,

    "Game Development": `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-linecap="round"
             stroke-linejoin="round">

            <path d="M6 7h12c3 0 5 10 3 12
                     -2 2-5-3-6-3H9
                     c-1 0-4 5-6 3C1 17 3 7 6 7Z"/>

            <path d="M7 9v6M4 12h6"/>
            <path d="M15 11h2M18 14h2"/>

        </svg>
    `,

    "Infra & DevOps": `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-linecap="round"
             stroke-linejoin="round">

            <path d="M9 3H7a2 2 0 0 0-2 2v4
                     l-3 3 3 3v4a2 2 0 0 0 2 2h2"/>

            <path d="M15 3h2a2 2 0 0 1 2 2v4
                     l3 3-3 3v4a2 2 0 0 1-2 2h-2"/>

            <circle cx="12" cy="8" r="1"
                    fill="currentColor" stroke="none"/>

            <circle cx="12" cy="16" r="1"
                    fill="currentColor" stroke="none"/>

        </svg>
    `,

    "Databases": `
        <svg viewBox="0 0 24 24"
             fill="currentColor">

            <ellipse cx="12" cy="5" rx="9" ry="4"/>

            <path d="M3 7v4c0 5 18 5 18 0V7
                     c-4 4-14 4-18 0Z"/>

            <path d="M3 14v4c0 5 18 5 18 0v-4
                     c-4 4-14 4-18 0Z"/>

        </svg>
    `,

    "Ferramentas": `
        <svg viewBox="0 0 24 24">

            <rect x="4" y="4"
                  width="16" height="16"
                  rx="2"
                  transform="rotate(45 12 12)"
                  fill="currentColor"/>

            <path d="m7 6 9 10M11 10v7"
                  stroke="#100d17"
                  stroke-width="1.8"
                  fill="none"/>

            <circle cx="7" cy="6" r="2"
                    fill="#100d17"/>

            <circle cx="16" cy="16" r="2"
                    fill="#100d17"/>

            <circle cx="11" cy="17" r="2"
                    fill="#100d17"/>

        </svg>
    `
};

    const icon = document.createElement("span");

    icon.className = "group-icon";

    icon.innerHTML = categoryIcons[category.title] || "";

    icon.setAttribute("aria-hidden", "true");


    header.append(title, icon);

    const description = document.createElement("p");
    description.className = "group-description";
    description.textContent = category.description;

    const techList = document.createElement("div");
    techList.className = "tech-list";

    category.technologies.forEach(([name, iconName, color]) => {

        const tech = document.createElement("span");

        tech.className = "tech";
        tech.tabIndex = 0;

        tech.style.setProperty("--tech-color", color);

        const techIcon = document.createElement("i");

        techIcon.className = `devicon-${iconName}`;

        techIcon.setAttribute("aria-hidden", "true");

        const label = document.createElement("span");

        label.textContent = name;

        tech.append(techIcon, label);

        techList.appendChild(tech);

    });

    group.append(header, description, techList);

    panel.appendChild(group);

});

}


// =====================================
// MENU MOBILE
// =====================================

const mobileMenu = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

function closeNavigation() {
    if (!navigation || !mobileMenu) return;

    navigation.classList.remove("open");
    mobileMenu.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-label", "Abrir menu");

    const icon = mobileMenu.querySelector("svg, i");
    if (icon) {
        icon.outerHTML = '<i data-lucide="menu"></i>';
        if (window.lucide) {
            lucide.createIcons();
        }
    }
}

if (mobileMenu && navigation) {
    mobileMenu.addEventListener("click", () => {
        const opened = navigation.classList.toggle("open");

        mobileMenu.setAttribute("aria-expanded", String(opened));
        mobileMenu.setAttribute(
            "aria-label",
            opened ? "Fechar menu" : "Abrir menu"
        );

        const icon = mobileMenu.querySelector("svg");
        if (icon) {
            icon.outerHTML = opened
                ? '<i data-lucide="x"></i>'
                : '<i data-lucide="menu"></i>';

            if (window.lucide) {
                lucide.createIcons();
            }
        }
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeNavigation();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 700) {
            closeNavigation();
        }
    });
}

// =====================================
// ANIMAÇÕES DE ENTRADA
// =====================================

if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    const animatedElements = document.querySelectorAll(
        ".about-content, .stack-group, .education-card, .footer-main, .footer-info"
    );

    document.body.classList.add("reveal-ready");

    const scrollObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    scrollObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    animatedElements.forEach(element => {

        element.classList.add("reveal");

        scrollObserver.observe(element);

    });

}

// =====================================
// ANO AUTOMÁTICO
// =====================================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// =====================================
// MENSAGEM NO CONSOLE
// =====================================

console.log(
    "%c ALICE VICENTE ",
    "background: #9333ea; color: white; font-size: 24px; padding: 10px;"
);

console.log(
    "%c From games to web. Always learning.",
    "color: #c084fc; font-size: 13px;"
);


// =====================================
// ILUMINAÇÃO DO CURSOR
// =====================================

const cursorGlow = document.querySelector(".cursor-glow");

if (
    cursorGlow &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    let mouseX = 0;
    let mouseY = 0;

    let glowX = 0;
    let glowY = 0;

    let glowFrame = null;
    let glowActive = false;

    document.addEventListener("pointermove", event => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        if (!glowActive) {
            glowX = mouseX;
            glowY = mouseY;
        }

        glowActive = true;

        cursorGlow.classList.add("active");

        if (glowFrame === null) {
            animateGlow();
        }

    });

    document.documentElement.addEventListener("pointerleave", () => {

        glowActive = false;

        cursorGlow.classList.remove("active");

    });

    function animateGlow() {

        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;

        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;

        if (
            glowActive &&
            Math.hypot(mouseX - glowX, mouseY - glowY) > 0.1
        ) {
            glowFrame = requestAnimationFrame(animateGlow);
        } else {
            glowFrame = null;
        }
    }
}


// =====================================
// PARTÍCULAS FLUTUANTES
// =====================================

const particleContainer = document.getElementById("particles");

if (
    particleContainer &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    const particleAmount = 25;

    for (let i = 0; i < particleAmount; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.setProperty(
            "--left", `${Math.random() * 100}%`
        );

        particle.style.setProperty(
            "--top", `${Math.random() * 100}%`
        );

        particle.style.setProperty(
            "--size", `${Math.random() * 2 + 1}px`
        );

        particle.style.setProperty(
            "--duration", `${Math.random() * 8 + 8}s`
        );

        particle.style.setProperty(
            "--delay", `${Math.random() * -15}s`
        );

        particleContainer.appendChild(particle);
    }
}


// =====================================
// ILUMINAÇÃO DOS PROJETOS
// =====================================

document.querySelectorAll(".lab-card").forEach(card => {

    card.addEventListener("pointermove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--card-x", `${x}px`);
        card.style.setProperty("--card-y", `${y}px`);

    });

});


// =====================================
// PIXEL ART — PIXELFORGE
// =====================================

const pixelContainer = document.getElementById("pixel-art");

const pixelPattern = [

    "000011110000",
    "001111111100",
    "011011110110",
    "011111111110",
    "001101101100",
    "000110011000"

];

if (pixelContainer) {

    pixelPattern.join("").split("").forEach(pixel => {

        const cell = document.createElement("span");

        cell.className = "pixel-cell";

        if (pixel === "1") {
            cell.classList.add("filled");
        }

        pixelContainer.appendChild(cell);

    });

}


// =====================================
// INICIALIZAÇÃO DO PORTFÓLIO
// =====================================

(() => {

    const boot = document.getElementById("boot-screen");
    const progress = document.getElementById("boot-progress");
    const status = document.getElementById("boot-status");

    if (!boot || !progress || !status) return;

    // Proteção de acessibilidade
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        boot.remove();
        return;
}

    // Exibir apenas uma vez por sessão

    try {

        if (sessionStorage.getItem("aliceBooted")) {
            boot.remove();
            return;
        }

        sessionStorage.setItem("aliceBooted", "true");

    } catch (error) {
        // Continua funcionando sem armazenamento
    }

    boot.classList.add("active");
    document.body.classList.add("booting");

    let value = 0;

    const bootInterval = setInterval(() => {

        value = Math.min(value + 5, 100);

        progress.style.width = `${value}%`;

        if (value < 30) {

            status.textContent =
                "Initializing system...";

        } else if (value < 60) {

            status.textContent =
                "Loading interface...";

        } else if (value < 90) {

            status.textContent =
                "Connecting modules...";

        } else {

            status.textContent =
                "System ready.";

        }

        if (value === 100) {

            clearInterval(bootInterval);

            setTimeout(() => {

                boot.classList.add("finished");

                document.body.classList.remove("booting");

                setTimeout(() => {
                    boot.remove();
                }, 450);

            }, 250);
        }

    }, 65);

})();


// =====================================
// PROGRESSO DE ROLAGEM
// =====================================

(() => {

    const bar = document.getElementById(
        "scroll-progress-bar"
    );

    if (!bar) return;

    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const pageHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = pageHeight > 0
            ? scrollTop / pageHeight
            : 0;

        bar.style.transform =
            `scaleX(${Math.max(0, Math.min(1, progress))})`;
    }

    window.addEventListener(
        "scroll",
        updateScrollProgress,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateScrollProgress
    );

    window.addEventListener(
        "load",
        updateScrollProgress
    );

    updateScrollProgress();

})();


// =====================================
// TERMINAL — COMANDOS SECRETOS
// =====================================

(() => {

    const form = document.getElementById(
        "terminal-input-form"
    );

    const input = document.getElementById(
        "terminal-input"
    );

    const output = document.getElementById(
        "terminal-output"
    );

    const command = document.getElementById(
        "command"
    );

    const game = document.getElementById(
        "secret-game"
    );

    if (!form || !input || !output || !command || !game) {
        return;
    }

    form.addEventListener("submit", event => {

        event.preventDefault();

        clearInterval(typingTimer);

        const value = input.value
            .trim()
            .toLowerCase();

        if (!value) return;

        command.textContent = value;

        document.querySelectorAll(
            ".terminal-buttons button"
        ).forEach(button => {

            button.classList.remove("active");

        });

        switch (value) {

            case "help":

                output.textContent =
                    "Comandos disponíveis:\n" +
                    "sobre — apresentação\n" +
                    "stacks — tecnologias\n" +
                    "formacao — trajetória\n" +
                    "clear — limpar terminal\n" +
                    "secret — explorar";

                break;

            case "sobre":

                output.textContent =
                    "Nome: Alice Vicente\n" +
                    "Origem: programação para games\n" +
                    "Caminho atual: desenvolvimento web";

                break;

            case "stacks":

                output.textContent =
                    "Games: C++, Java, Lua\n" +
                    "Web: tecnologias em estudo";

                break;

            case "formacao":
            case "formação":

                output.textContent =
                    "Programação para games.\n" +
                    "Desenvolvimento web em formação.";

                break;

            case "clear":

                output.textContent = "";

                break;

            case "secret":

                output.textContent =
                    "Módulo secreto encontrado...\n" +
                    "Uma pista: tudo começou com jogos.\n" +
                    "Digite game para continuar.";

                break;

            case "game":
            case "play":

                output.textContent =
                    "Access granted.\n" +
                    "Loading secret module...";

                if (!game.open) {
                    game.showModal();
                }

                break;

            case "whoami":

                output.textContent =
                    "Alice Vicente.\n" +
                    "Always learning. Always building.";

                break;

            default:

                output.textContent =
                    `Comando "${value}" não encontrado.\n` +
                    "Digite help para ver os comandos.";

        }

        input.value = "";

    });

})();


// =====================================
// PIXEL HUNT — GAME ENGINE
// =====================================

(() => {

    const game = document.getElementById("secret-game");
    const arena = document.getElementById("game-arena");
    const crystal = document.getElementById("game-crystal");

    const scoreText = document.getElementById("game-score");
    const timeText = document.getElementById("game-time");
    const recordText = document.getElementById("game-record");

    const message = document.getElementById("game-message");
    const startButton = document.getElementById("game-start");
    const closeButton = document.getElementById("game-close");

    if (
        !game ||
        !arena ||
        !crystal ||
        !scoreText ||
        !timeText ||
        !recordText ||
        !message ||
        !startButton ||
        !closeButton
    ) return;

    const targetScore = 10;
    const duration = 15;

    let score = 0;
    let timeLeft = duration;
    let record = 0;

    let running = false;
    let timer = null;
    let deadline = 0;

    // Recuperar recorde

    try {

        record = Number(
            localStorage.getItem("pixelHuntRecord")
        ) || 0;

    } catch (error) {
        record = 0;
    }

    recordText.textContent = record;


    // Atualizar placar

    function updateStats() {

        scoreText.textContent = score;
        timeText.textContent = timeLeft;
        recordText.textContent = record;

    }


    // Posicionar cristal aleatoriamente

    function moveCrystal() {

        const maxX = Math.max(
            0,
            arena.clientWidth - crystal.offsetWidth
        );

        const maxY = Math.max(
            0,
            arena.clientHeight - crystal.offsetHeight
        );

        crystal.style.left =
            `${Math.random() * maxX}px`;

        crystal.style.top =
            `${Math.random() * maxY}px`;

    }


    // Finalizar missão

    function finishGame(victory) {

        clearInterval(timer);

        timer = null;
        running = false;

        crystal.hidden = true;

        startButton.disabled = false;
        startButton.textContent = "Jogar novamente";

        if (score > record) {

            record = score;

            try {

                localStorage.setItem(
                    "pixelHuntRecord",
                    record
                );

            } catch (error) {
                // Recorde permanece na sessão
            }
        }

        if (victory) {

            message.textContent =
                "MISSION COMPLETE! Você desbloqueou a conquista Pixel Hunter.";

            message.className =
                "game-message success";

        } else {

            message.textContent =
                `GAME OVER. Você capturou ${score} cristais. Tente novamente!`;

            message.className =
                "game-message failed";

        }

        updateStats();

    }


    // Iniciar missão

    function startGame() {

        clearInterval(timer);

        score = 0;
        timeLeft = duration;

        running = true;

        deadline = performance.now() +
            duration * 1000;

        message.textContent =
            "Missão iniciada. Capture os cristais!";

        message.className = "game-message";

        startButton.disabled = true;
        startButton.textContent = "Missão em andamento...";

        crystal.hidden = false;

        updateStats();
        moveCrystal();

        crystal.focus({ preventScroll: true });

        timer = setInterval(() => {

            timeLeft = Math.max(
                0,
                Math.ceil(
                    (deadline - performance.now()) / 1000
                )
            );

            updateStats();

            if (timeLeft <= 0) {
                finishGame(false);
            }

        }, 100);

    }


    // Capturar cristal

    crystal.addEventListener("click", () => {

        if (!running) return;

        if (performance.now() >= deadline) {

            timeLeft = 0;

            finishGame(false);

            return;
        }

        score++;

        updateStats();

        if (score >= targetScore) {

            finishGame(true);

        } else {

            moveCrystal();

        }

    });


    // Iniciar e fechar

    startButton.addEventListener(
        "click",
        startGame
    );

    closeButton.addEventListener("click", () => {

        game.close();

    });


    // Limpar partida ao fechar, inclusive com ESC

    game.addEventListener("close", () => {

        clearInterval(timer);

        timer = null;
        running = false;

        crystal.hidden = true;

        score = 0;
        timeLeft = duration;

        startButton.disabled = false;
        startButton.textContent = "Iniciar missão";

        message.className = "game-message";

        message.textContent =
            "Aguardando início da missão...";

        updateStats();

    });


    // Reposicionar em caso de redimensionamento

    window.addEventListener("resize", () => {

        if (running) {
            moveCrystal();
        }

    });

})();
