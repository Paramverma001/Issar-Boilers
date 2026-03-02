<<<<<<< HEAD

//Lightbox Modal
function openModal(src) {
  const modalImg = document.getElementById("lightboxImg");
  modalImg.src = src;
  const modal = new bootstrap.Modal(document.getElementById("lightboxModal"));
  modal.show();
}

// Scripts
function showProduct(id) {
  document.querySelectorAll('.product-details').forEach(el => el.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}
// Optional JS for scroll shadow effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".custom-navbar");
  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.4)";
  } else {
    navbar.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.3)";
  }
});

  document.addEventListener('click', function (event) {
    const isClickInsideNavbar = document.querySelector('.navbar').contains(event.target);
    const navbarCollapse = document.getElementById('navbarNav');

    if (!isClickInsideNavbar && navbarCollapse.classList.contains('show')) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: true });
      bsCollapse.hide();
    }
  });
this.dpr = 0.75; // ~25% of native pixel density

gsap.ticker.add((time, deltaTime) => {
  if (anim.running) {
    anim.update(deltaTime / 1000);
    anim.render();
  }
});
ctx.clearRect(0, 0, width, height);
ctx.fillStyle = "rgba(0,0,0,0.15)";
ctx.fillRect(0, 0, width, height);
ScrollTrigger.config({ autoRefreshEvents: "visibilitychange,DOMContentLoaded,load" });

document.querySelectorAll('[data-anim="steam"]').forEach(section => {
  const canvas = section.querySelector('.bg-canvas');
  const ctx = canvas.getContext('2d');

  let particles = [];
  const particleCount = 30; // Number of steam particles
  let width, height;

  function resizeCanvas() {
    width = canvas.width = section.clientWidth;
    height = canvas.height = section.clientHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Create particles
  function createParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: height + Math.random() * height / 2,
        radius: Math.random() * 12 + 5,
        opacity: Math.random() * 0.4 + 0.1,
        speed: Math.random() * 0.6 + 0.3,
        drift: (Math.random() - 0.5) * 0.3
      });
    }
  }
  createParticles();

  // Draw particles
  function drawParticles() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
      ctx.fill();
    });
  }

  // Update particle positions
  function updateParticles() {
    particles.forEach(p => {
      p.y -= p.speed;
      p.x += p.drift;
      if (p.y + p.radius < 0) {
        p.x = Math.random() * width;
        p.y = height + p.radius;
        p.radius = Math.random() * 12 + 5;
        p.opacity = Math.random() * 0.4 + 0.1;
        p.speed = Math.random() * 0.6 + 0.3;
        p.drift = (Math.random() - 0.5) * 0.3;
      }
    });
  }

  // Animation loop
  function animate() {
    drawParticles();
    updateParticles();
    requestAnimationFrame(animate);
  }
  animate();
});

function initWavesAnimation(canvas) {
  const ctx = canvas.getContext("2d");
  let width = canvas.width = canvas.offsetWidth;
  let height = canvas.height = canvas.offsetHeight;

  let wave1 = { amp: 20, len: 0.02, speed: 0.02, color: "rgba(77,166,255,0.4)", offset: 0 };
  let wave2 = { amp: 15, len: 0.025, speed: 0.015, color: "rgba(77,166,255,0.6)", offset: Math.PI / 2 };

  function drawWave(wave, time) {
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    for (let x = 0; x <= width; x++) {
      let y = height / 2 + Math.sin(x * wave.len + time * wave.speed + wave.offset) * wave.amp;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = wave.color;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function animate(time) {
    ctx.clearRect(0, 0, width, height);
    drawWave(wave1, time);
    drawWave(wave2, time);
    requestAnimationFrame(animate);
  }

  animate(0);

  window.addEventListener("resize", () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  });
}

// Attach to the specific section
document.querySelectorAll('[data-anim="waves"]').forEach(section => {
  const canvas = section.querySelector("canvas");
  initWavesAnimation(canvas);
});

=======

//Lightbox Modal
function openModal(src) {
  const modalImg = document.getElementById("lightboxImg");
  modalImg.src = src;
  const modal = new bootstrap.Modal(document.getElementById("lightboxModal"));
  modal.show();
}

// Scripts
function showProduct(id) {
  document.querySelectorAll('.product-details').forEach(el => el.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}
// Optional JS for scroll shadow effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".custom-navbar");
  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.4)";
  } else {
    navbar.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.3)";
  }
});

  document.addEventListener('click', function (event) {
    const isClickInsideNavbar = document.querySelector('.navbar').contains(event.target);
    const navbarCollapse = document.getElementById('navbarNav');

    if (!isClickInsideNavbar && navbarCollapse.classList.contains('show')) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: true });
      bsCollapse.hide();
    }
  });
this.dpr = 0.75; // ~25% of native pixel density

gsap.ticker.add((time, deltaTime) => {
  if (anim.running) {
    anim.update(deltaTime / 1000);
    anim.render();
  }
});
ctx.clearRect(0, 0, width, height);
ctx.fillStyle = "rgba(0,0,0,0.15)";
ctx.fillRect(0, 0, width, height);
ScrollTrigger.config({ autoRefreshEvents: "visibilitychange,DOMContentLoaded,load" });

document.querySelectorAll('[data-anim="steam"]').forEach(section => {
  const canvas = section.querySelector('.bg-canvas');
  const ctx = canvas.getContext('2d');

  let particles = [];
  const particleCount = 30; // Number of steam particles
  let width, height;

  function resizeCanvas() {
    width = canvas.width = section.clientWidth;
    height = canvas.height = section.clientHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Create particles
  function createParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: height + Math.random() * height / 2,
        radius: Math.random() * 12 + 5,
        opacity: Math.random() * 0.4 + 0.1,
        speed: Math.random() * 0.6 + 0.3,
        drift: (Math.random() - 0.5) * 0.3
      });
    }
  }
  createParticles();

  // Draw particles
  function drawParticles() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
      ctx.fill();
    });
  }

  // Update particle positions
  function updateParticles() {
    particles.forEach(p => {
      p.y -= p.speed;
      p.x += p.drift;
      if (p.y + p.radius < 0) {
        p.x = Math.random() * width;
        p.y = height + p.radius;
        p.radius = Math.random() * 12 + 5;
        p.opacity = Math.random() * 0.4 + 0.1;
        p.speed = Math.random() * 0.6 + 0.3;
        p.drift = (Math.random() - 0.5) * 0.3;
      }
    });
  }

  // Animation loop
  function animate() {
    drawParticles();
    updateParticles();
    requestAnimationFrame(animate);
  }
  animate();
});

function initWavesAnimation(canvas) {
  const ctx = canvas.getContext("2d");
  let width = canvas.width = canvas.offsetWidth;
  let height = canvas.height = canvas.offsetHeight;

  let wave1 = { amp: 20, len: 0.02, speed: 0.02, color: "rgba(77,166,255,0.4)", offset: 0 };
  let wave2 = { amp: 15, len: 0.025, speed: 0.015, color: "rgba(77,166,255,0.6)", offset: Math.PI / 2 };

  function drawWave(wave, time) {
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    for (let x = 0; x <= width; x++) {
      let y = height / 2 + Math.sin(x * wave.len + time * wave.speed + wave.offset) * wave.amp;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = wave.color;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function animate(time) {
    ctx.clearRect(0, 0, width, height);
    drawWave(wave1, time);
    drawWave(wave2, time);
    requestAnimationFrame(animate);
  }

  animate(0);

  window.addEventListener("resize", () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  });
}

// Attach to the specific section
document.querySelectorAll('[data-anim="waves"]').forEach(section => {
  const canvas = section.querySelector("canvas");
  initWavesAnimation(canvas);
});

>>>>>>> 68c11e78f624cf74605672d3be8e860e004a06c7
