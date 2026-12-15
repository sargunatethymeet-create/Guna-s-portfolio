
/* ==================================================
   GUNA.DEV — COMPLETE JAVASCRIPT
   ================================================== */


/* ==================================================
   RETURN FROM PROJECT PAGES — SKIP INTRO & OPEN PROJECTS
   ================================================== */

const gunaSkipIntro = sessionStorage.getItem("gunaSkipIntro") === "1";

/* ===== GUNA.DEV HUMAN DISSOLVE INTRO — SAFE START + FAILSAFE ===== */

(() => {
    const intro = document.getElementById("gunaCinematicIntro");
    const canvas = document.getElementById("goldParticles");

    if (!intro) return;

    // Returning from a project page must never replay or block the portfolio.
    if (gunaSkipIntro) {
        intro.remove();
        document.body.style.overflow = "";
        return;
    }

    let finished = false;
    let animationStarted = false;
    let particles = [];
    let frameId = 0;
    let exitTimer = 0;

    const finishIntro = () => {
        if (finished) return;
        finished = true;
        window.clearTimeout(exitTimer);
        window.clearTimeout(failsafeTimer);
        if (frameId) cancelAnimationFrame(frameId);
        intro.classList.add("intro-exit");
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
        window.setTimeout(() => intro.remove(), 1400);
    };

    // Absolute safety net: a failed animation can never cover the website forever.
    const failsafeTimer = window.setTimeout(finishIntro, 14000);

    try {
        const ctx = canvas ? canvas.getContext("2d") : null;

        const resize = () => {
            if (!canvas || !ctx) return;
            canvas.width = Math.max(1, window.innerWidth);
            canvas.height = Math.max(1, window.innerHeight);
        };

        const createParticles = () => {
            if (!canvas || !ctx) return;
            particles = [];
            for (let i = 0; i < 650; i++) {
                particles.push({
                    x: canvas.width / 2 + (Math.random() - 0.5) * 240,
                    y: canvas.height / 2 + (Math.random() - 0.5) * 380,
                    vx: (Math.random() - 0.5) * 9,
                    vy: (Math.random() - 0.5) * 9,
                    size: Math.random() * 3 + 0.5,
                    alpha: 1
                });
            }
        };

        const animateParticles = () => {
            if (!ctx || finished) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let hasVisibleParticles = false;

            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy -= 0.025;
                p.alpha -= 0.009;
                if (p.alpha > 0) {
                    hasVisibleParticles = true;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(230,185,90,${p.alpha})`;
                    ctx.shadowColor = "#e6b95a";
                    ctx.shadowBlur = 12;
                    ctx.fill();
                }
            });

            if (hasVisibleParticles) frameId = requestAnimationFrame(animateParticles);
        };

        const dissolve = () => {
            if (animationStarted || finished) return;
            animationStarted = true;
            intro.classList.add("show-logo");
            createParticles();
            animateParticles();

            exitTimer = window.setTimeout(() => {
                finishIntro();
            }, 4200);
        };

        resize();
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
        window.addEventListener("resize", resize, { passive: true });

        // If canvas support is unavailable, skip the particle phase and still open the site.
        window.setTimeout(dissolve, ctx ? 5500 : 1200);
    } catch (error) {
        console.error("GUNA.DEV intro error:", error);
        finishIntro();
    }
})();



if (gunaSkipIntro) {
    sessionStorage.removeItem("gunaSkipIntro");
    document.documentElement.classList.add("guna-returning");

    const returnStyle = document.createElement("style");
    returnStyle.textContent = `
        #gunaIntro,
        #gunaCinematicIntro,
        #gunaRevival {
            display: none !important;
            opacity: 0 !important;
            visibility: hidden !important;
            pointer-events: none !important;
        }
    `;
    document.head.appendChild(returnStyle);

    window.addEventListener("load", () => {
        const projectsSection = document.getElementById("projects");

        if (projectsSection) {
            const top = projectsSection.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: "auto" });
        }
    }, { once: true });
}


/* ==================================================
   01. FOOTER YEAR
   ================================================== */

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


/* ==================================================
   02. MOBILE NAVIGATION
   ================================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";

        });

    });

}


/* ==================================================
   03. SCROLL REVEAL
   ================================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                revealItems.forEach((item) => item.classList.add('is-visible'));
                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


/* ==================================================
   04. ACTIVE NAVIGATION
   ================================================== */

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link[href^='#']");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navItems.forEach(link => {

                    const isActive =
                        link.getAttribute("href") === "#" + entry.target.id;

                    link.classList.toggle("active", isActive);

                });

            }

        });

    }, {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

}


/* ==================================================
   05. DESKTOP CURSOR GLOW
   ================================================== */

const cursorGlow = document.querySelector(".cursor-glow");

if (
    cursorGlow &&
    window.matchMedia("(pointer: fine)").matches
) {

    window.addEventListener("pointermove", event => {

        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";

    }, { passive: true });

}


/* ==================================================
   06. 3D CARD TILT
   ================================================== */

const tiltCards = document.querySelectorAll(".tilt-card");

if (window.matchMedia("(pointer: fine)").matches) {

    tiltCards.forEach(card => {

        card.addEventListener("pointermove", event => {

            const rect = card.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 5;
            const rotateX = (0.5 - y) * 5;

            card.style.transform =
                `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;

        });

        card.addEventListener("pointerleave", () => {
            card.style.transform = "";
        });

    });

}


/* ==================================================
   07. HERO ENTRANCE ANIMATION
   ================================================== */

window.addEventListener("load", () => {

    document.querySelectorAll(".hero .reveal").forEach(element => {
        element.classList.add("visible");
    });

});

/* EDUCATION MOUSE CONTROLLED CAR — single initialization */

(() => {
    const education = document.getElementById("education");
    const movingCar = document.getElementById("movingCar");
    const road = document.querySelector(".education-road");
    const car = document.querySelector(".top-road-car");

    if (!education || !movingCar || !road || !car) return;

    let firstDirection = true;
    let isInside = false;

    car.style.transition = "top 3s ease-in-out";

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !isInside) {
                isInside = true;

                const maxPosition = Math.max(
                    0,
                    road.clientHeight - car.offsetHeight
                );

                if (firstDirection) {
                    car.style.top = "0px";

                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            car.style.top = maxPosition + "px";
                        });
                    });
                } else {
                    car.style.top = maxPosition + "px";

                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            car.style.top = "0px";
                        });
                    });
                }

                firstDirection = !firstDirection;
            }

            if (!entry.isIntersecting) {
                isInside = false;
            }
        });
    }, {
        threshold: 0.3
    });

    observer.observe(education);
})();


/* ==================================================
   09. EDUCATION — GOLD LIGHT ANIMATION

   Uses the existing timeline border.
   Mouse controls light position.
   Scroll controls light when pointer leaves.
   ================================================== */

(() => {

    const section = document.querySelector("#education");
    const timeline = section?.querySelector(".timeline");

    if (!section || !timeline) return;

    let progress = 0;
    let target = 0;
    let animationFrame = 0;
    let pointerInside = false;

    const clamp = value => Math.max(0, Math.min(1, value));


    // Calculate scroll position

    function getScrollProgress() {

        const rect = timeline.getBoundingClientRect();

        const lineTop = rect.top + window.scrollY;
        const lineHeight = Math.max(1, rect.height);

        const viewPoint =
            window.scrollY + window.innerHeight * 0.52;

        return clamp((viewPoint - lineTop) / lineHeight);

    }


    // Calculate mouse position

    function getMouseProgress(clientY) {

        const rect = timeline.getBoundingClientRect();

        return clamp(
            (clientY - rect.top) / Math.max(1, rect.height)
        );

    }


    // Smooth gold-light movement

    function animate() {

        progress += (target - progress) * 0.14;

        if (Math.abs(target - progress) < 0.001) {
            progress = target;
        }

        timeline.style.setProperty(
            "--gold-progress",
            `${progress * 100}%`
        );

        if (progress !== target) {

            animationFrame = requestAnimationFrame(animate);

        } else {

            animationFrame = 0;

        }

    }


    function moveLight(value) {

        target = clamp(value);

        if (!animationFrame) {
            animationFrame = requestAnimationFrame(animate);
        }

    }


    // Scroll event

    window.addEventListener("scroll", () => {

        if (!pointerInside) {
            moveLight(getScrollProgress());
        }

    }, { passive: true });



    // Mouse enters Education

    section.addEventListener("pointerenter", () => {
        pointerInside = true;
    });


    // Mouse controls gold light

    section.addEventListener("pointermove", event => {

        moveLight(getMouseProgress(event.clientY));

    }, { passive: true });


    // Mouse leaves Education

    section.addEventListener("pointerleave", () => {

        pointerInside = false;
        moveLight(getScrollProgress());

    });


    // Initial position

    progress = getScrollProgress();
    target = progress;

    timeline.style.setProperty(
        "--gold-progress",
        `${progress * 100}%`
    );

})();


/* ==================================================
   10. PROJECT — KEY AND DOOR OPENING
   ================================================== */


function openProject(button, page) {

    const card = button.closest(".project-card");

    if (!card || card.classList.contains("opening")) {
        return;
    }

    card.classList.add("opening");

    const preview = document.createElement("div");
    preview.id = "project-preview-transition";

    preview.innerHTML = `
        <iframe
            class="project-preview-frame"
            title="Project Preview"
            src="${page}">
        </iframe>

        <div class="project-preview-door project-preview-left">
            <span>GUNA.DEV</span>
        </div>

        <div class="project-preview-door project-preview-right">
            <span>MY PROJECT</span>
        </div>

        <div class="project-preview-lock">✦</div>
    `;

    document.body.appendChild(preview);

    const frame = preview.querySelector("iframe");

    let redirected = false;

    function openActualProject() {
        if (redirected) return;

        redirected = true;
        window.location.href = page;
    }

    frame.addEventListener("load", () => {

        try {
            const projectDocument = frame.contentDocument;

            const oldTransition =
                projectDocument.querySelector(".project-transition");

            if (oldTransition) {
                oldTransition.remove();
            }

            projectDocument.body.classList.remove("project-entering");

        } catch (error) {
            // Keep the preview if iframe styling is unavailable.
        }

        requestAnimationFrame(() => {
            preview.classList.add("is-open");
        });

        setTimeout(openActualProject, 1800);

    }, { once: true });

    // Fallback if preview takes too long to load.
    setTimeout(openActualProject, 7000);
}

/* ==================================================
   END OF GUNA.DEV JAVASCRIPT
   ================================================== */

// INDIVIDUAL SKILL CARD FLIP
document.querySelectorAll("[data-flip-card]").forEach((card) => {

    function flipCard() {
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", flipped);
    }

    card.addEventListener("click", flipCard);

    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            flipCard();
        }
    });

});


// ===== BACK TO TOP ARROW =====

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("show", window.scrollY > 300);
    }, { passive: true });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* GOLDEN SCOOTY SCROLL MOVEMENT */

const scooty = document.getElementById("goldScooty");
const track = document.querySelector(".scooty-track");

if (scooty && track) {

    function updateScootyPosition() {

        const maxScroll =
            document.documentElement.scrollHeight - window.innerHeight;

        const maxMove =
            track.clientWidth - scooty.offsetWidth;

        const progress = maxScroll > 0
            ? window.scrollY / maxScroll
            : 0;

        const position = Math.max(
            0,
            Math.min(progress * maxMove, maxMove)
        );

        scooty.style.left = position + "px";
    }

    window.addEventListener("scroll", updateScootyPosition, {
        passive: true
    });

    window.addEventListener("resize", updateScootyPosition);

    updateScootyPosition();
}

/* GUNA.DEV DIGITAL IDENTITY REVEAL */

(() => {
    const intro = document.getElementById("gunaIntro");
    const canvas = document.getElementById("introCanvas");

    if (!intro || !canvas || gunaSkipIntro) return;

    const ctx = canvas.getContext("2d");

    let width, height;
    let particles = [];
    let silhouettePoints = [];
    let logoPoints = [];
    let startTime = null;
    let animationFrame;

    const particleCount = 1100;
    const duration = 5200;

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;

        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function getShapePoints(drawShape) {
        const offscreen = document.createElement("canvas");
        offscreen.width = width;
        offscreen.height = height;

        const c = offscreen.getContext("2d");
        drawShape(c);

        const data = c.getImageData(0, 0, width, height).data;
        const points = [];

        for (let y = 0; y < height; y += 5) {
            for (let x = 0; x < width; x += 5) {
                const index = (y * width + x) * 4;

                if (data[index + 3] > 100) {
                    points.push({ x, y });
                }
            }
        }

        return points;
    }

    function createSilhouette() {
        return getShapePoints(c => {
            const centerX = width / 2;
            const centerY = height / 2 - 35;

            c.fillStyle = "#ffffff";

            // Head
            c.beginPath();
            c.arc(centerX, centerY - 105, 35, 0, Math.PI * 2);
            c.fill();

            // Body
            c.beginPath();
            c.moveTo(centerX - 42, centerY - 55);
            c.lineTo(centerX + 42, centerY - 55);
            c.lineTo(centerX + 58, centerY + 65);
            c.lineTo(centerX - 58, centerY + 65);
            c.closePath();
            c.fill();

            // Arms
            c.beginPath();
            c.moveTo(centerX - 38, centerY - 48);
            c.lineTo(centerX - 100, centerY + 45);
            c.lineTo(centerX - 78, centerY + 58);
            c.lineTo(centerX - 15, centerY - 10);
            c.closePath();
            c.fill();

            c.beginPath();
            c.moveTo(centerX + 38, centerY - 48);
            c.lineTo(centerX + 100, centerY + 45);
            c.lineTo(centerX + 78, centerY + 58);
            c.lineTo(centerX + 15, centerY - 10);
            c.closePath();
            c.fill();

            // Legs
            c.beginPath();
            c.moveTo(centerX - 50, centerY + 55);
            c.lineTo(centerX - 15, centerY + 55);
            c.lineTo(centerX - 28, centerY + 170);
            c.lineTo(centerX - 58, centerY + 170);
            c.closePath();
            c.fill();

            c.beginPath();
            c.moveTo(centerX + 15, centerY + 55);
            c.lineTo(centerX + 50, centerY + 55);
            c.lineTo(centerX + 58, centerY + 170);
            c.lineTo(centerX + 28, centerY + 170);
            c.closePath();
            c.fill();
        });
    }

    function createLogo() {
        return getShapePoints(c => {
            const fontSize = Math.min(width * 0.15, 115);

            c.fillStyle = "#ffffff";
            c.textAlign = "center";
            c.textBaseline = "middle";
            c.font = `bold ${fontSize}px Arial`;

            c.fillText("GUNA.DEV", width / 2, height / 2);
        });
    }

    function createParticles() {
        silhouettePoints = createSilhouette();
        logoPoints = createLogo();

        particles = [];

        for (let i = 0; i < particleCount; i++) {
            const target = silhouettePoints[
                i % silhouettePoints.length
            ];

            const logo = logoPoints[
                i % logoPoints.length
            ];

            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                startX: Math.random() * width,
                startY: Math.random() * height,
                targetX: target.x,
                targetY: target.y,
                logoX: logo.x,
                logoY: logo.y,
                size: Math.random() * 2 + 1,
                alpha: Math.random() * 0.7 + 0.3
            });
        }
    }

    function ease(t) {
        return t * t * (3 - 2 * t);
    }

    function animate(timestamp) {
        if (!startTime) startTime = timestamp;

        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);

        ctx.clearRect(0, 0, width, height);

        let stage;

        if (progress < 0.43) {
            stage = 0;
        } else if (progress < 0.55) {
            stage = 1;
        } else {
            stage = 2;
        }

        particles.forEach(p => {
            let targetX, targetY, amount;

            if (stage === 0) {
                amount = ease(Math.min(progress / 0.43, 1));
                targetX = p.targetX;
                targetY = p.targetY;
            } else if (stage === 1) {
                amount = 1;
                targetX = p.targetX;
                targetY = p.targetY;
            } else {
                amount = ease(Math.min((progress - 0.55) / 0.45, 1));
                targetX = p.logoX;
                targetY = p.logoY;
            }

            const destinationX = stage === 2 ? p.logoX : p.targetX;
            const destinationY = stage === 2 ? p.logoY : p.targetY;

            const x = p.startX + (destinationX - p.startX) * amount;
            const y = p.startY + (destinationY - p.startY) * amount;

            ctx.beginPath();
            ctx.arc(x, y, p.size, 0, Math.PI * 2);

            ctx.fillStyle = `rgba(224, 184, 92, ${p.alpha})`;
            ctx.shadowColor = "#d5a642";
            ctx.shadowBlur = 9;
            ctx.fill();
        });

        ctx.shadowBlur = 0;

        if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
        } else {
            intro.classList.add("intro-finished");
            document.body.style.overflow = "";
        }
    }

    document.body.style.overflow = "hidden";

    resizeCanvas();
    createParticles();

    window.addEventListener("resize", () => {
        cancelAnimationFrame(animationFrame);
        resizeCanvas();
        createParticles();
        startTime = null;
        animationFrame = requestAnimationFrame(animate);
    });

    animationFrame = requestAnimationFrame(animate);

})();

/* ==========================================
   ANCIENT TREASURE MAP — SKILLS ANIMATION
========================================== */

(() => {
    const skillsSection = document.getElementById("skills");

    if (!skillsSection) return;

    const cards = skillsSection.querySelectorAll("[data-flip-card]");

    if (cards.length !== 6) {
        console.warn("Treasure Map: Expected 6 skill cards.");
        return;
    }

    const map = cards[0].parentElement;

    // Cards must be direct siblings for this layout.
    if (![...cards].every(card => card.parentElement === map)) {
        console.warn("Treasure Map: Skill cards are not in the same container.");
        return;
    }

    map.classList.add("guna-treasure-map");

    const route = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg"
    );

    route.setAttribute("class", "guna-map-route");
    route.setAttribute("viewBox", "0 0 1000 520");
    route.setAttribute("preserveAspectRatio", "none");
    route.setAttribute("aria-hidden", "true");

    const path = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path"
    );

    path.setAttribute(
        "d",
        "M 165 125 C 260 65, 390 65, 500 125 S 740 185, 835 125 C 930 220, 920 300, 835 390 S 600 450, 500 390 S 260 330, 165 390"
    );

    route.appendChild(path);
    map.prepend(route);

   const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            map.classList.add("map-open");
        } else {
            map.classList.remove("map-open");
        }
    });
}, {
    threshold: 0.2
});

observer.observe(skillsSection);  {     threshold: 0.25
    };

    observer.observe(skillsSection);
})();
/* ===== PAPER ROCKET CONTACT ANIMATION ===== */

(() => {
    const contact = document.getElementById("contact");

    if (!contact || contact.querySelector(".guna-paper-rocket")) return;

    const rocket = document.createElement("div");
    rocket.className = "guna-paper-rocket";
    rocket.setAttribute("aria-hidden", "true");

    contact.appendChild(rocket);
})();
/* SKILLS TRAFFIC LIGHT SEQUENCE */
document.addEventListener("DOMContentLoaded", function () {

    const pressBtn = document.getElementById("skillPressBtn");

    if (!pressBtn) return;

    const lights = [
        document.getElementById("skillRed"),
        document.getElementById("skillYellow"),
        document.getElementById("skillGreen")
    ];

    const cards = document.querySelectorAll(
        "#skills [data-flip-card]"
    );

    const wait = ms =>
        new Promise(resolve => setTimeout(resolve, ms));

    pressBtn.addEventListener("click", async function () {

        if (pressBtn.disabled) return;

        pressBtn.disabled = true;

        // RED → YELLOW → GREEN
        for (const light of lights) {
            light.classList.add("active");
            await wait(700);
            light.classList.remove("active");
            await wait(250);
        }

        // Open six skill cards one by one
        for (const card of cards) {
            card.classList.add("skill-sequence-open");
            await wait(450);
        }

        pressBtn.textContent = "COMPLETED";
    });

});
