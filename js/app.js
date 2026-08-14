document.addEventListener("DOMContentLoaded", () => {
    const data = PORTFOLIO_DATA;

    setPersonalContent(data.personal);
    setExperienceContent(data.experience);
    renderSkills(data.skills);
    renderProjects(data.projects);
    renderProjectFilters(data.projects);

    setupBootScreen(data.bootMessages);
    setupRotatingText(data.personal.rotatingRoles);
    setupNavigation();
    setupTerminal(data);
    setupProjectModal(data.projects);
    setupTheme();
    setupEffects();
    setupCursor();
    setupMagneticButtons();
    setupTiltCards();
    setupScrollReveal();
    setupAchievements();
    setupKonamiCode();
    setupNeonReflection();

    document.querySelector("#current-year").textContent =
        new Date().getFullYear();
});

function setPersonalContent(personal) {
    setText("#hero-name", personal.name);
    setText("#footer-name", personal.name);
    setText("#hero-summary", personal.heroSummary);
    setText("#about-text", personal.about);
    setText("#location-text", personal.location);
    setText("#status-text", personal.status);
    setText("#focus-text", personal.focus);
    setText("#level-text", personal.level);
    setText("#profile-card-text", personal.profileCardText);
    setText("#availability-text", personal.availability);

    const glitchHeading = document.querySelector(".glitch");
    glitchHeading.dataset.text = `Hi, I’m ${personal.name}.`;

    const profileImage = document.querySelector("#profile-image");
    profileImage.src = personal.profileImage;
    profileImage.alt = `${personal.name}'s profile`;

    setLink("#github-link", personal.github);
    setLink("#linkedin-link", personal.linkedin);
    setLink("#email-link", `mailto:${personal.email}`);
    setLink("#hero-email-link", `mailto:${personal.email}`);
    setLink("#cv-link", personal.cv);

    setLink("#contact-email-display", `mailto:${personal.email}`);
    setText("#contact-email-display", personal.email);

    setLink("#contact-github-display", personal.github);
    setLink("#contact-linkedin-display", personal.linkedin);

    const tagContainer = document.querySelector("#hero-tags");
    tagContainer.innerHTML = personal.heroTags
        .map((tag) => `<span>${escapeHtml(tag)}</span>`)
        .join("");
}

function setExperienceContent(experience) {
    setText("#developer-level", `LVL ${String(experience.level).padStart(2, "0")}`);
    setText("#xp-caption", experience.caption);

    const xpFill = document.querySelector("#xp-bar-fill");
    xpFill.style.width = `${Math.min(100, Math.max(0, experience.xp))}%`;

    const list = document.querySelector("#achievement-list");
    list.innerHTML = experience.achievements
        .map((achievement) => `<div><span>✓</span>${escapeHtml(achievement)}</div>`)
        .join("");
}

function renderSkills(skills) {
    const container = document.querySelector("#skills-grid");

    container.innerHTML = skills.map((skill) => `
        <article class="skill-card reveal tilt-card">
            <div class="skill-card-top">
                <span>${escapeHtml(skill.category)}</span>
                <strong>${escapeHtml(skill.name)}</strong>
            </div>

            <p>${escapeHtml(skill.description)}</p>

            <div class="skill-meter" aria-label="${escapeHtml(skill.name)} skill level ${skill.level}%">
                <div class="skill-meter-fill" style="--skill-level: ${skill.level}%"></div>
            </div>

            <span class="skill-percentage">${skill.level}%</span>
        </article>
    `).join("");
}

function renderProjects(projects, activeCategory = "All") {
    const container = document.querySelector("#project-grid");

    const visibleProjects = activeCategory === "All"
        ? projects
        : projects.filter((project) => project.category === activeCategory);

    container.innerHTML = visibleProjects.map((project) => {
        const githubButton = project.github
            ? `<a class="text-link" href="${escapeAttribute(project.github)}" target="_blank" rel="noreferrer">GitHub ↗</a>`
            : "";

        const demoButton = project.liveDemo
            ? `<a class="text-link" href="${escapeAttribute(project.liveDemo)}" target="_blank" rel="noreferrer">Live demo ↗</a>`
            : "";

        return `
            <article class="project-card reveal ${project.featured ? "featured-project" : ""}">
                <button
                    class="project-preview-button"
                    type="button"
                    data-project-id="${escapeAttribute(project.id)}"
                    aria-label="Open ${escapeAttribute(project.title)} preview"
                >
                    <img
                        src="${escapeAttribute(project.image)}"
                        alt="Preview of ${escapeAttribute(project.title)}"
                        loading="lazy"
                    >
                    <span>OPEN PROJECT</span>
                </button>

                <div class="project-card-content">
                    <div class="project-title-row">
                        <h3>${escapeHtml(project.title)}</h3>
                        ${project.featured ? '<span class="featured-label">FEATURED</span>' : ""}
                    </div>

                    <p>${escapeHtml(project.description)}</p>

                    <div class="project-tags">
                        ${project.technologies
                            .map((technology) => `<span>${escapeHtml(technology)}</span>`)
                            .join("")}
                    </div>

                    <div class="project-links">
                        ${githubButton}
                        ${demoButton}
                        <button
                            class="text-link project-details-button"
                            type="button"
                            data-project-id="${escapeAttribute(project.id)}"
                        >
                            Details ↗
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    setupScrollReveal();
}

function renderProjectFilters(projects) {
    const container = document.querySelector("#project-filters");
    const categories = ["All", ...new Set(projects.map((project) => project.category))];

    container.innerHTML = categories.map((category, index) => `
        <button
            type="button"
            class="${index === 0 ? "active" : ""}"
            data-filter="${escapeAttribute(category)}"
        >
            ${escapeHtml(category)}
        </button>
    `).join("");

    container.addEventListener("click", (event) => {
        const button = event.target.closest("button");
        if (!button) return;

        container.querySelectorAll("button").forEach((item) => {
            item.classList.toggle("active", item === button);
        });

        renderProjects(projects, button.dataset.filter);
    });
}


function setupBootScreen(messages) {
    const screen = document.querySelector("#boot-screen");
    const output = document.querySelector("#boot-lines");
    const progress = document.querySelector("#boot-progress-bar");
    const skip = document.querySelector("#boot-skip");

    if (sessionStorage.getItem("minaBootSeen") === "true") {
        screen.remove();
        return;
    }

    let index = 0;

    const finish = () => {
        sessionStorage.setItem("minaBootSeen", "true");
        screen.classList.add("boot-finished");
        window.setTimeout(() => screen.remove(), 650);
    };

    const timer = window.setInterval(() => {
        if (index >= messages.length) {
            window.clearInterval(timer);
            progress.style.width = "100%";
            window.setTimeout(finish, 450);
            return;
        }

        const line = document.createElement("p");
        line.textContent = `> ${messages[index]}`;
        output.appendChild(line);

        progress.style.width = `${((index + 1) / messages.length) * 100}%`;
        index += 1;
    }, 380);

    skip.addEventListener("click", () => {
        window.clearInterval(timer);
        finish();
    });
}

function setupRotatingText(roles) {
    const element = document.querySelector("#changing-text");

    if (!roles || roles.length === 0) return;

    let index = 0;

    window.setInterval(() => {
        element.classList.add("text-hidden");

        window.setTimeout(() => {
            index = (index + 1) % roles.length;
            element.textContent = roles[index];
            element.classList.remove("text-hidden");
        }, 220);
    }, 2600);
}

function setupNavigation() {
    const toggle = document.querySelector(".menu-toggle");
    const links = document.querySelector(".nav-links");

    toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!isOpen));
        links.classList.toggle("nav-open");
    });

    links.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            toggle.setAttribute("aria-expanded", "false");
            links.classList.remove("nav-open");
        });
    });

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                navLinks.forEach((link) => {
                    const matches = link.getAttribute("href") === `#${entry.target.id}`;
                    link.classList.toggle("active", matches);
                });
            });
        },
        { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
}


function setupTerminal(data) {
    const form = document.querySelector("#terminal-form");
    const input = document.querySelector("#terminal-input");
    const output = document.querySelector("#terminal-output");
    const clearButton = document.querySelector("#terminal-clear");

    const commands = {
        help: () => [
            "Available commands:",
            "about, skills, projects, contact, socials, clear, secret"
        ],
        about: () => [data.personal.about],
        skills: () => data.skills.map((skill) => `${skill.name}: ${skill.level}%`),
        projects: () => data.projects.map((project) => project.title),
        contact: () => [`Email: ${data.personal.email}`],
        socials: () => [
            `GitHub: ${data.personal.github}`,
            `LinkedIn: ${data.personal.linkedin}`
        ],
        secret: () => {
            unlockAchievement("TERMINAL EXPLORER", "You discovered the secret terminal command.");
            return ["ACCESS GRANTED.", "Achievement unlocked."];
        },
        clear: () => {
            output.innerHTML = "";
            return [];
        }
    };

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const command = input.value.trim().toLowerCase();
        if (!command) return;

        appendTerminalLine(output, `mina@portfolio:~$ ${command}`, "terminal-command");

        const response = commands[command]
            ? commands[command]()
            : [`Command not found: ${command}. Type help.`];

        response.forEach((line) => appendTerminalLine(output, line));
        input.value = "";
        output.scrollTop = output.scrollHeight;
    });

    clearButton.addEventListener("click", () => {
        output.innerHTML = "";
        input.focus();
    });
}

function appendTerminalLine(output, text, className = "") {
    const line = document.createElement("p");
    line.textContent = text;
    if (className) line.className = className;
    output.appendChild(line);
}

function setupProjectModal(projects) {
    const modal = document.querySelector("#project-modal");
    const modalImage = document.querySelector("#modal-image");
    const modalTitle = document.querySelector("#modal-title");
    const modalDescription = document.querySelector("#modal-description");
    const modalTags = document.querySelector("#modal-tags");
    const modalLinks = document.querySelector("#modal-links");

    document.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-project-id]");

        if (trigger) {
            const project = projects.find((item) => item.id === trigger.dataset.projectId);
            if (!project) return;

            modalImage.src = project.image;
            modalImage.alt = `Preview of ${project.title}`;
            modalTitle.textContent = project.title;
            modalDescription.textContent = project.description;
            modalTags.innerHTML = project.technologies
                .map((technology) => `<span>${escapeHtml(technology)}</span>`)
                .join("");

            modalLinks.innerHTML = [
                project.github
                    ? `<a class="button button-secondary" href="${escapeAttribute(project.github)}" target="_blank" rel="noreferrer">Open GitHub</a>`
                    : "",
                project.liveDemo
                    ? `<a class="button button-primary" href="${escapeAttribute(project.liveDemo)}" target="_blank" rel="noreferrer">Open live demo</a>`
                    : ""
            ].join("");

            modal.classList.add("modal-open");
            modal.setAttribute("aria-hidden", "false");
            document.body.classList.add("modal-active");
            unlockAchievement("PROJECT VIEWER", "You opened a project preview.");
        }

        if (event.target.closest("[data-close-modal]")) {
            closeModal(modal);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("modal-open")) {
            closeModal(modal);
        }
    });
}

function closeModal(modal) {
    modal.classList.remove("modal-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-active");
}

function setupTheme() {
    const button = document.querySelector("#theme-toggle");
    const savedTheme = localStorage.getItem("minaTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    button.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        const theme = document.body.classList.contains("light-mode") ? "light" : "dark";
        localStorage.setItem("minaTheme", theme);
        unlockAchievement("COLOUR SWITCHER", "You changed the interface mode.");
    });
}

function setupEffects() {
    const button = document.querySelector("#effects-toggle");
    const rainLayer = document.querySelector("#rain-layer");
    const canvas = document.querySelector("#particle-canvas");

    createRain(rainLayer);
    const stopParticles = startParticles(canvas);

    if (button) {
        button.addEventListener("click", () => {
            document.body.classList.toggle("effects-off");
            const off = document.body.classList.contains("effects-off");
            button.setAttribute("aria-pressed", String(off));
        });
    }

    window.addEventListener("beforeunload", stopParticles);
}

function createRain(container) {
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < 38; index += 1) {
        const drop = document.createElement("span");
        drop.style.left = `${Math.random() * 100}%`;
        drop.style.animationDelay = `${Math.random() * 2.5}s`;
        drop.style.animationDuration = `${0.9 + Math.random() * 1.5}s`;
        drop.style.opacity = `${0.08 + Math.random() * 0.18}`;
        fragment.appendChild(drop);
    }

    container.appendChild(fragment);
}

function startParticles(canvas) {
    const context = canvas.getContext("2d");
    const particles = [];
    let animationId = 0;

    function resize() {
        canvas.width = window.innerWidth * window.devicePixelRatio;
        canvas.height = window.innerHeight * window.devicePixelRatio;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    }

    function createParticle(x, y) {
        particles.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 0.7,
            vy: (Math.random() - 0.5) * 0.7,
            life: 1
        });
    }

    window.addEventListener("pointermove", (event) => {
        if (document.body.classList.contains("effects-off")) return;
        if (Math.random() > 0.55) createParticle(event.clientX, event.clientY);
    });

    function animate() {
        context.clearRect(0, 0, window.innerWidth, window.innerHeight);

        particles.forEach((particle) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= 0.018;

            context.globalAlpha = Math.max(0, particle.life);
            context.beginPath();
            context.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
            context.fillStyle = "#55e7df";
            context.fill();
        });

        for (let index = particles.length - 1; index >= 0; index -= 1) {
            if (particles[index].life <= 0) particles.splice(index, 1);
        }

        animationId = requestAnimationFrame(animate);
    }

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => cancelAnimationFrame(animationId);
}







function setupCursor() {
    const dot = document.querySelector("#cursor-dot");
    const ring = document.querySelector("#cursor-ring");

    if (window.matchMedia("(pointer: coarse)").matches) {
        dot.remove();
        ring.remove();
        return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener("pointermove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    document.addEventListener("mouseover", (event) => {
        const interactive = event.target.closest("a, button, input, textarea, .tilt-card");
        document.body.classList.toggle("cursor-hover", Boolean(interactive));
    });

    function animateRing() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
        requestAnimationFrame(animateRing);
    }

    animateRing();
}

function setupMagneticButtons() {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.querySelectorAll(".magnetic").forEach((button) => {
        button.addEventListener("pointermove", (event) => {
            const rect = button.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;
            button.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
        });

        button.addEventListener("pointerleave", () => {
            button.style.transform = "";
        });
    });
}

function setupTiltCards() {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.addEventListener("pointermove", (event) => {
        const card = event.target.closest(".tilt-card");
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        card.style.setProperty("--tilt-x", `${y * -7}deg`);
        card.style.setProperty("--tilt-y", `${x * 7}deg`);
    });

    document.addEventListener("pointerout", (event) => {
        const card = event.target.closest(".tilt-card");
        if (!card || card.contains(event.relatedTarget)) return;
        card.style.removeProperty("--tilt-x");
        card.style.removeProperty("--tilt-y");
    });
}

function setupScrollReveal() {
    const elements = document.querySelectorAll(".reveal:not([data-reveal-ready])");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    elements.forEach((element) => {
        element.dataset.revealReady = "true";
        observer.observe(element);
    });
}

function setupAchievements() {
    const secretButton = document.querySelector("#secret-button");
    const resetButton = document.querySelector("#reset-achievements");

    secretButton.addEventListener("click", () => {
        unlockAchievement("CURIOUS MIND", "You pressed the button you were warned about.");
        document.body.classList.toggle("secret-mode");
    });

    resetButton.addEventListener("click", () => {
        localStorage.removeItem("minaAchievements");
        showAchievement("RESET COMPLETE", "Achievement history cleared.");
    });

    window.setTimeout(() => {
        unlockAchievement("WELCOME TO MINA.OS", "You entered the portfolio.");
    }, 1800);
}

function unlockAchievement(title, text) {
    const stored = JSON.parse(localStorage.getItem("minaAchievements") || "[]");

    if (stored.includes(title)) return;

    stored.push(title);
    localStorage.setItem("minaAchievements", JSON.stringify(stored));
    showAchievement(title, text);
}

function showAchievement(title, text) {
    const box = document.querySelector("#achievement");
    setText("#achievement-title", title);
    setText("#achievement-text", text);

    box.classList.add("achievement-show");

    window.clearTimeout(showAchievement.timeoutId);
    showAchievement.timeoutId = window.setTimeout(() => {
        box.classList.remove("achievement-show");
    }, 3400);
}

function setupKonamiCode() {
    const required = [
        "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
        "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
        "b", "a"
    ];

    const entered = [];

    document.addEventListener("keydown", (event) => {
        entered.push(event.key);
        if (entered.length > required.length) entered.shift();

        if (required.every((key, index) => entered[index] === key)) {
            document.body.classList.toggle("konami-mode");
            unlockAchievement("NIGHT CITY LEGEND", "You entered the Konami code.");
            entered.length = 0;
        }
    });
}

function setupNeonReflection() {
    document.addEventListener("pointermove", event => {
        const x = ((event.clientX / window.innerWidth) - 0.5) * 26;
        const y = ((event.clientY / window.innerHeight) - 0.5) * 26;
        document.documentElement.style.setProperty("--light-x", `${x}px`);
        document.documentElement.style.setProperty("--light-y", `${y}px`);
    });
}

function setText(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
}

function setLink(selector, href) {
    const element = document.querySelector(selector);
    if (element) element.href = href;
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
    return escapeHtml(value);
}
