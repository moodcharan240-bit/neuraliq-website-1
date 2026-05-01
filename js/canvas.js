// Neural Canvas Background Animation
(function () {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, nodes = [], animId;

  const COLORS = {
    node:    'rgba(0, 245, 212, ',
    link:    'rgba(123, 47, 247, ',
    pulse:   'rgba(0, 245, 212, '
  };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createNodes() {
    nodes = [];
    const count = Math.min(Math.floor((W * H) / 18000), 80);
    for (let i = 0; i < count; i++) {
      nodes.push({
        x:   Math.random() * W,
        y:   Math.random() * H,
        vx:  (Math.random() - 0.5) * 0.35,
        vy:  (Math.random() - 0.5) * 0.35,
        r:   Math.random() * 2.5 + 1,
        opacity: Math.random() * 0.6 + 0.2,
        pulse:   Math.random() * Math.PI * 2
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Update
    nodes.forEach(n => {
      n.x += n.vx;
      n.y += n.vy;
      n.pulse += 0.02;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    });

    // Draw connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        const maxDist = 140;

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.25;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = COLORS.link + alpha + ')';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    nodes.forEach(n => {
      const pulseFactor = Math.sin(n.pulse) * 0.3 + 0.7;
      const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 3);
      grd.addColorStop(0, COLORS.node + (n.opacity * pulseFactor) + ')');
      grd.addColorStop(1, COLORS.node + '0)');

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * 3, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.node + (n.opacity * pulseFactor) + ')';
      ctx.fill();
    });

    animId = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    resize();
    createNodes();
  });

  resize();
  createNodes();
  draw();

  // Mouse interaction
  window.addEventListener('mousemove', (e) => {
    nodes.forEach(n => {
      const dx = e.clientX - n.x;
      const dy = e.clientY - n.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 100) {
        n.vx -= dx * 0.0003;
        n.vy -= dy * 0.0003;
      }
    });
  });
})();
