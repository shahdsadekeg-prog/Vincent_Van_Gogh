// رسم طبقات أمواج متصلة ومتحركة (Realistic Connected Waves)
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let time = 0;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// تعريف طبقات الأمواج من الأبعد (الأعلى) للأقرب (الأسفل) بألوان متناغمة مع التصميم
const waves = [
    {
        yBase: 0.16,
        amplitude: 28,
        frequency: 0.0045,
        speed: 0.012,
        phase: 0,
        color: 'rgba(199, 232, 202, 0.55)' // أخضر نعناعي فاتح
    },
    {
        yBase: 0.32,
        amplitude: 36,
        frequency: 0.0038,
        speed: 0.016,
        phase: 1.5,
        color: 'rgba(163, 210, 202, 0.65)' // فيروزي ناعم
    },
    {
        yBase: 0.50,
        amplitude: 44,
        frequency: 0.0032,
        speed: 0.02,
        phase: 3.1,
        color: 'rgba(127, 181, 181, 0.72)' // أزرق مخضر متوسط
    },
    {
        yBase: 0.68,
        amplitude: 40,
        frequency: 0.004,
        speed: 0.024,
        phase: 4.7,
        color: 'rgba(94, 156, 160, 0.78)' // أزرق مخضر أعمق
    },
    {
        yBase: 0.86,
        amplitude: 32,
        frequency: 0.005,
        speed: 0.028,
        phase: 2.2,
        color: 'rgba(112, 155, 140, 0.85)' // أخضر نعناعي غامق
    }
];

function drawWaves() {
    ctx.clearRect(0, 0, width, height);

    // تدرج لوني خفيف للخلفية
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, '#d8ece6');
    bgGrad.addColorStop(0.5, '#b6dcd4');
    bgGrad.addColorStop(1, '#8ec2ba');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    time += 1;

    for (let w of waves) {
        ctx.beginPath();
        const baseY = height * w.yBase;

        // رسم خط الموجة من اليسار لليمين
        for (let x = 0; x <= width + 10; x += 10) {
            const wave1 = Math.sin(x * w.frequency + time * w.speed + w.phase) * w.amplitude;
            const wave2 = Math.cos(x * (w.frequency * 0.55) - time * (w.speed * 0.7)) * (w.amplitude * 0.35);
            const y = baseY + wave1 + wave2;

            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        // إغلاق الشكل للأسفل لتلوين جسم الموجة
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        ctx.fillStyle = w.color;
        ctx.fill();

        // لمعة خفيفة على قمة الموجة لإبراز شكلها
        ctx.beginPath();
        for (let x = 0; x <= width + 10; x += 10) {
            const wave1 = Math.sin(x * w.frequency + time * w.speed + w.phase) * w.amplitude;
            const wave2 = Math.cos(x * (w.frequency * 0.55) - time * (w.speed * 0.7)) * (w.amplitude * 0.35);
            const y = baseY + wave1 + wave2;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    requestAnimationFrame(drawWaves);
}
drawWaves();

// تفعيل مربع البحث في شريط التنقل
const searchInput = document.getElementById('input');
if (searchInput) {
    searchInput.addEventListener('keyup', function (e) {
        const query = e.target.value.toLowerCase().trim();
        const cards = document.querySelectorAll('.painting-card');

        if (cards.length > 0) {
            cards.forEach(card => {
                const text = card.innerText.toLowerCase();
                card.style.display = text.includes(query) ? 'block' : 'none';
            });
        } else if (e.key === 'Enter' && query !== '') {
            window.location.href = `paintings.html?q=${encodeURIComponent(query)}`;
        }
    });

    window.addEventListener('DOMContentLoaded', () => {
        const params = new URLSearchParams(window.location.search);
        const q = params.get('q');
        if (q) {
            searchInput.value = q;
            searchInput.dispatchEvent(new Event('keyup'));
        }
    });
}