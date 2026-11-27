const openGiftBtn = document.getElementById('openGiftBtn');
const welcomeScreen = document.getElementById('welcomeScreen');
const mainContent = document.getElementById('mainContent');
const musicBtn = document.getElementById('musicBtn');
const blowCandleBtn = document.getElementById('blowCandleBtn');
const flame = document.getElementById('flame');
const typingText = document.getElementById('typingText');

const wishMessage = "Chúc mừng sinh nhật Vy! Bước sang tuổi mới, Vinh chúc cô gái của bame luôn giữ được nụ cười rạng rỡ trên môi, trái tim luôn ấm áp và bình yên. Mong mọi dự định, ước mơ của Vy đều sớm trở thành hiện thực, học tập thật tốt và luôn gặp thật nhiều may mắn trên hành trình phía trước. Happy Birthday! 🎂✨";

const bgMusic = new Audio('nhac.mp4');
bgMusic.loop = true;
bgMusic.volume = 0.85;

let isPlaying = false;
let isTyped = false;

bgMusic.addEventListener('error', () => {
    musicBtn.textContent = '⚠️ Thiếu file nhac.mp4';
});

function startBirthdayMusic() {
    bgMusic.play().then(() => {
        isPlaying = true;
        musicBtn.textContent = '⏸️ Tạm Dừng Nhạc';
    }).catch(() => {
        isPlaying = false;
        musicBtn.textContent = '🎵 Bật Nhạc Sinh Nhật';
    });
}

function stopBirthdayMusic() {
    bgMusic.pause();
    isPlaying = false;
    musicBtn.textContent = '🎵 Bật Nhạc Sinh Nhật';
}

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        stopBirthdayMusic();
    } else {
        startBirthdayMusic();
    }
});

function typeWriter(text, i = 0) {
    if (i < text.length) {
        typingText.textContent += text.charAt(i);
        setTimeout(() => typeWriter(text, i + 1), 35);
    }
}

openGiftBtn.addEventListener('click', () => {
    welcomeScreen.style.opacity = '0';
    setTimeout(() => {
        welcomeScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
        if (!isTyped) {
            isTyped = true;
            typingText.textContent = '';
            typeWriter(wishMessage);
        }
        startBirthdayMusic();
        launchBurst();
    }, 600);
});

blowCandleBtn.addEventListener('click', () => {
    if (!flame.classList.contains('out')) {
        flame.classList.add('out');
        blowCandleBtn.textContent = '🎉 Điều ước của Vy sẽ thành hiện thực!';
        launchBurst();
        launchBurst();
    } else {
        flame.classList.remove('out');
        blowCandleBtn.textContent = '🌬️ Thổi nến & Ước nguyện';
    }
});

const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.01;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.06;
        this.alpha -= this.decay;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function launchBurst() {
    const colors = ['#ff2a5f', '#ffd166', '#ffffff', '#ff758f', '#c77dff', '#4cc9f0'];
    const x = Math.random() * (canvas.width * 0.8) + canvas.width * 0.1;
    const y = Math.random() * (canvas.height * 0.45) + canvas.height * 0.1;
    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 45; i++) {
        particles.push(new Particle(x, y, color));
    }
}

setInterval(() => {
    if (!mainContent.classList.contains('hidden')) {
        launchBurst();
    }
}, 1800);

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.alpha > 0);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateFireworks);
}
animateFireworks();