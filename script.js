function calculateCost() {
    let price = document.getElementById("event").value;
    let tickets = document.getElementById("tickets").value;

    if (price && tickets) {
        let total = price * tickets;
        document.getElementById("total").textContent = "Total Cost: ₹" + total;
    }
}

function saveData() {
    let name = document.getElementById("name").value;
    let event = document.getElementById("event");
    let eventName = event.options[event.selectedIndex].text;
    let tickets = document.getElementById("tickets").value;
    let price = event.value;

    if (!price) {
        alert("Please select an event");
        return false;
    }

    let total = price * tickets;
    
    // store booking details and a generated reference + timestamp
    const bookingDate = new Date().toISOString();
    const bookingRef = 'BMS' + Date.now().toString(36).toUpperCase().slice(-8);

    localStorage.setItem("name", name);
    localStorage.setItem("eventName", eventName);
    localStorage.setItem("tickets", tickets);
    localStorage.setItem("cost", total);
    localStorage.setItem("bookingRef", bookingRef);
    localStorage.setItem("bookingDate", bookingDate);

    return true;
}

/* Interactive red web background using canvas */
(function interactiveWeb() {
    const canvas = document.getElementById('web-bg');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0, height = 0;
    let particles = [];
    // No mouse interaction: keep background static/independent of cursor
    const mouse = { x: null, y: null };

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initParticles();
    }

    function initParticles() {
        particles = [];
        // density: approx one particle per 6000-8000 px
        const count = Math.max(20, Math.round((width * height) / 70000));
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6,
                r: Math.random() * 1.6 + 0.6
            });
        }
    }

    window.addEventListener('resize', () => { resize(); });

    resize();

    function frame() {
        ctx.clearRect(0, 0, width, height);

        // update & draw particles
        for (let p of particles) {
            // gentle drifting motion (no cursor interaction)
            p.vx += (Math.random() - 0.5) * 0.02;
            p.vy += (Math.random() - 0.5) * 0.02;
            p.x += p.vx;
            p.y += p.vy;

            // wrap around edges softly
            if (p.x < -10) p.x = width + 10;
            if (p.x > width + 10) p.x = -10;
            if (p.y < -10) p.y = height + 10;
            if (p.y > height + 10) p.y = -10;

            // draw soft glow dot
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 20);
            g.addColorStop(0, 'rgba(255,150,150,0.95)');
            g.addColorStop(0.4, 'rgba(255,80,80,0.6)');
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        }

        // connections
        for (let i = 0; i < particles.length; i++) {
            const a = particles[i];
            for (let j = i + 1; j < particles.length; j++) {
                const b = particles[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const d2 = dx * dx + dy * dy;
                const max = 160 * 160;
                if (d2 < max) {
                    const d = Math.sqrt(d2);
                    const alpha = Math.max(0, 0.8 * (1 - d / 160));
                    ctx.strokeStyle = 'rgba(255,90,90,' + alpha.toFixed(3) + ')';
                    ctx.lineWidth = 0.9;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }

        // damping
        for (let p of particles) { p.vx *= 0.95; p.vy *= 0.95; }

        requestAnimationFrame(frame);
    }

    frame();

})();
