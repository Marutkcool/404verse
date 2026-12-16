
// COSMIC PARTICLE ENGINE

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

canvas.id = "universe-canvas";
document.body.prepend(canvas);

let particles = [];
const PARTICLE_COUNT = 55;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.35;
        this.speedY = (Math.random() - 0.5) * 0.35;
        this.opacity = Math.random() * 0.6 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(190,125,255,${this.opacity})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#a64dff";
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

animate();


// INTERACTIVE PROJECT PORTALS

const projects = {
    ascii: {
        tag: "DIMENSION 01",
        symbol: "⌘",
        title: "ASCII DIMENSION",
        description: "Discover how Python and OpenCV can transform visual media into animated ASCII art. A creative experiment exploring code as a visual language.",
        tech: "PYTHON · OPENCV · ASCII ART"
    },
    neon: {
        tag: "DIMENSION 02",
        symbol: "◈",
        title: "NEON DIMENSION",
        description: "Explore a futuristic holographic motorcycle experience with neon particles, animated environments and interactive 3D experiments.",
        tech: "HTML · CSS · JAVASCRIPT · 3D"
    },
    ai: {
        tag: "DIMENSION 03",
        symbol: "✧",
        title: "AI DIMENSION",
        description: "Meet VERONICA, a local-first personal AI assistant experiment exploring private AI inference, Python and voice interaction.",
        tech: "PYTHON · OLLAMA · QWEN · AI"
    },
    dark: {
        tag: "DIMENSION 04",
        symbol: "☠",
        title: "DARK DIMENSION",
        description: "A Hindi 2D horror video generator experiment combining storytelling, consistent characters, animation planning and female narration.",
        tech: "PYTHON · 2D ANIMATION · EDGE TTS"
    }
};

const modal = document.getElementById("projectModal");

document.querySelectorAll(".portal").forEach(portal => {
    portal.addEventListener("click", () => {
        const project = projects[portal.dataset.project];

        document.getElementById("modalTag").textContent = project.tag;
        document.getElementById("modalSymbol").textContent = project.symbol;
        document.getElementById("modalTitle").textContent = project.title;
        document.getElementById("modalDescription").textContent = project.description;
        document.getElementById("modalTech").textContent = project.tech;

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
    });
});

function closeModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
}

document.getElementById("modalClose").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
});

