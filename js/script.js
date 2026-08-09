const progressBar = document.querySelector('.scroll-progress');
const cursorGlow = document.querySelector('.cursor-glow');
const canvas = document.getElementById('bg-canvas');
const ctx = canvas?.getContext('2d');
const heroImage = document.querySelector('.hero-image');
const profileImg = document.querySelector('.profile-img');
const form = document.querySelector('.contact-form');
const chatArea = document.getElementById('chatArea');
const subtitle = document.querySelector('.hero-subtitle');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

if (canvas && ctx) {
    const particles = [];
    let width = 0;
    let height = 0;

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        particles.length = 0;

        const count = Math.min(80, Math.floor(width / 18));
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 2.2 + 0.6,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                alpha: Math.random() * 0.7 + 0.2
            });
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < -5 || p.x > width + 5) p.vx *= -1;
            if (p.y < -5 || p.y > height + 5) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
            ctx.fill();
        }

        requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    drawParticles();
    window.addEventListener('resize', resizeCanvas);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const id = this.getAttribute('href');
        const target = document.querySelector(id);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

function updateActiveLink() {
    const scrollY = window.scrollY + 140;
    sections.forEach(section => {
        const offset = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollY >= offset && scrollY < offset + height) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${section.id}`);
            });
        }
    });
}

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    const hero = document.querySelector('.hero');
    if (hero && scrollTop > 100) {
        hero.style.transform = `translateY(${scrollTop * 0.12}px)`;
    } else if (hero) {
        hero.style.transform = 'translateY(0)';
    }

    if (navLinks.length) {
        updateActiveLink();
    }
}, { passive: true });

function revealOnScroll() {
    const revealItems = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealItems.forEach(item => observer.observe(item));
}

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    revealOnScroll();
    updateActiveLink();

    if (subtitle) {
        const text = subtitle.textContent.trim();
        subtitle.textContent = '';
        let index = 0;
        const typeText = () => {
            subtitle.textContent = text.slice(0, index);
            index += 1;
            if (index <= text.length) {
                setTimeout(typeText, 50);
            }
        };
        setTimeout(typeText, 300);
    }
});

if (heroImage && profileImg) {
    heroImage.addEventListener('mousemove', (e) => {
        const rect = profileImg.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const offsetX = (x / rect.width - 0.5) * 8;
        const offsetY = (y / rect.height - 0.5) * 8;
        profileImg.style.transform = `perspective(1000px) rotateY(${offsetX}deg) rotateX(${-offsetY}deg) translate3d(${offsetX * 0.6}px, ${offsetY * 0.6}px, 0)`;
    });

    heroImage.addEventListener('mouseleave', () => {
        profileImg.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0)';
    });
}

if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const nameInput = this.querySelector('input[type="text"]');
        const messageInput = this.querySelector('textarea');
        const button = this.querySelector('button');

        if (!messageInput || !nameInput || !button) return;

        const name = nameInput.value.trim() || 'Pengunjung';
        const message = messageInput.value.trim();

        if (!message) {
            const emptyState = document.createElement('div');
            emptyState.className = 'chat-bubble empty';
            emptyState.innerHTML = '<strong>Pesan belum lengkap</strong><p>Isi pesan dulu ya agar saya bisa membalasmu.</p>';
            if (chatArea) {
                chatArea.appendChild(emptyState);
                chatArea.scrollTop = chatArea.scrollHeight;
            }
            return;
        }

        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble';
        bubble.innerHTML = `
            <strong>${name}</strong>
            <p>${message}</p>
            <span>${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
        `;

        if (chatArea) {
            chatArea.appendChild(bubble);
            chatArea.scrollTop = chatArea.scrollHeight;
        }

        this.reset();
        button.innerHTML = '✅ Terkirim!';
        setTimeout(() => {
            button.innerHTML = 'Kirim Pesan';
        }, 1800);
    });
}

window.addEventListener('mousemove', (e) => {
    if (cursorGlow) {
        cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    }
});