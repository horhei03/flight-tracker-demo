/* ===================================
   Energy Beam Background (Canvas API)
   =================================== */
(function () {
    const container = document.getElementById('energy-beam-container');
    if (!container) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    container.appendChild(canvas);

    let width, height;
    let particles = [];
    let beams = [];

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 2 + 1;
            this.opacity = Math.random() * 0.5 + 0.3;
            this.hue = Math.random() * 60 + 200; // Blue to purple range
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
                this.reset();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 80%, 60%, ${this.opacity})`;
            ctx.fill();
        }
    }

    class EnergyBeam {
        constructor() {
            this.reset();
        }

        reset() {
            this.x1 = Math.random() * width;
            this.y1 = Math.random() * height;
            this.x2 = Math.random() * width;
            this.y2 = Math.random() * height;
            this.hue = Math.random() * 60 + 200;
            this.opacity = Math.random() * 0.3 + 0.1;
            this.width = Math.random() * 2 + 1;
            this.speed = Math.random() * 0.02 + 0.01;
            this.offset = 0;
        }

        update() {
            this.offset += this.speed;
            if (this.offset > 1) {
                this.reset();
            }
        }

        draw() {
            const gradient = ctx.createLinearGradient(this.x1, this.y1, this.x2, this.y2);
            gradient.addColorStop(0, `hsla(${this.hue}, 80%, 60%, 0)`);
            gradient.addColorStop(0.5, `hsla(${this.hue}, 80%, 60%, ${this.opacity})`);
            gradient.addColorStop(1, `hsla(${this.hue}, 80%, 60%, 0)`);

            ctx.beginPath();
            ctx.moveTo(this.x1, this.y1);
            ctx.lineTo(this.x2, this.y2);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = this.width;
            ctx.stroke();

            // Glow effect
            ctx.shadowBlur = 20;
            ctx.shadowColor = `hsla(${this.hue}, 80%, 60%, ${this.opacity})`;
            ctx.stroke();
            ctx.shadowBlur = 0;
        }
    }

    function init() {
        resize();

        // Create particles
        for (let i = 0; i < 150; i++) {
            particles.push(new Particle());
        }

        // Create energy beams
        for (let i = 0; i < 8; i++) {
            beams.push(new EnergyBeam());
        }

        animate();
    }

    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, width, height);

        // Update and draw beams
        beams.forEach(beam => {
            beam.update();
            beam.draw();
        });

        // Update and draw particles
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    init();
})();
