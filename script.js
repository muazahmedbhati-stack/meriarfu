/* ==========================================================================
   FOR MERI ARFU • NEW YEAR 2027 SURPRISE
   Canvas Fireworks, Heart Bursts, Scroll Color Bloom, Wax Seal & Music Box
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VIBRANT_COLORS = [
    '#ff2e93',
    '#ffd166',
    '#ff6b6b',
    '#00e5c3',
    '#c77dff',
    '#ff9f1c',
    '#ff85c0',
    '#fff3b0',
  ];

  // =========================================================================
  // 1. TOAST HELPER
  // =========================================================================
  const toastEl = document.getElementById('magic-toast');
  let toastTimer = null;

  function showToast(message, duration = 3000) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), duration);
  }

  // =========================================================================
  // 2. FULL-SCREEN CANVAS: STARS, PETALS, SPARKS & HEART FIREWORKS
  // =========================================================================
  const canvas = document.getElementById('sky-canvas');
  const ctx = canvas.getContext('2d');
  let cw = window.innerWidth;
  let ch = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeCanvas() {
    cw = window.innerWidth;
    ch = window.innerHeight;
    dpr = cw > 1280 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    canvas.style.width = `${cw}px`;
    canvas.style.height = `${ch}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  // Twinkling background stars
  const stars = Array.from({ length: 56 }, () => ({
    x: Math.random() * cw,
    y: Math.random() * ch,
    r: Math.random() * 1.9 + 0.5,
    alpha: Math.random() * 0.7 + 0.2,
    speed: Math.random() * 0.02 + 0.008,
    phase: Math.random() * Math.PI * 2,
    hue: VIBRANT_COLORS[Math.floor(Math.random() * VIBRANT_COLORS.length)],
  }));

  // Floating luminous rose petals / confetti dust
  const petals = Array.from({ length: prefersReducedMotion ? 8 : 20 }, () => ({
    x: Math.random() * cw,
    y: Math.random() * ch,
    size: Math.random() * 6 + 3.5,
    vx: (Math.random() - 0.5) * 0.45,
    vy: Math.random() * 0.65 + 0.25,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.03,
    sway: Math.random() * Math.PI * 2,
    color: ['#ff2e93', '#ff85c0', '#ffd166', '#ff6b6b', '#d6a4ff'][Math.floor(Math.random() * 5)],
    opacity: Math.random() * 0.55 + 0.25,
  }));

  // Rising soft glowing mini-hearts
  const floatingHearts = Array.from({ length: prefersReducedMotion ? 4 : 11 }, () => ({
    x: Math.random() * cw,
    y: Math.random() * ch,
    size: Math.random() * 7 + 5,
    vy: -(Math.random() * 0.55 + 0.22),
    sway: Math.random() * Math.PI * 2,
    swaySpeed: Math.random() * 0.018 + 0.008,
    alpha: Math.random() * 0.34 + 0.14,
    color: ['#ff2e93', '#ff6b9d', '#ffd166', '#ff85c0'][Math.floor(Math.random() * 4)],
  }));

  // Dynamic sparks & firework rockets
  const particles = [];
  const rockets = [];
  const MAX_PARTICLES = 220;

  function spawnBurst(x, y, count = 24, palette = VIBRANT_COLORS, speedScale = 1) {
    if (prefersReducedMotion) return;
    const room = Math.max(0, MAX_PARTICLES - particles.length);
    const actual = Math.min(count, room);
    for (let i = 0; i < actual; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = (Math.random() * 4.2 + 1.4) * speedScale;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 0.6,
        r: Math.random() * 2.8 + 1.1,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: Math.random() * 0.014 + 0.01,
        gravity: 0.06,
        drag: 0.982,
        twinkle: Math.random() > 0.5,
      });
    }
  }

  function spawnHeartFirework(x, y, color = '#ff2e93', scale = 1) {
    if (prefersReducedMotion) return;
    const count = 46;
    for (let i = 0; i < count; i++) {
      const t = (Math.PI * 2 * i) / count;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      const speed = 0.24 * scale + Math.random() * 0.04;
      particles.push({
        x,
        y,
        vx: hx * speed,
        vy: hy * speed,
        r: Math.random() * 2.6 + 1.4,
        color: i % 3 === 0 ? '#ffd166' : color,
        life: 1,
        decay: 0.0085 + Math.random() * 0.004,
        gravity: 0.028,
        drag: 0.978,
        twinkle: true,
      });
    }
  }

  function launchRocket(targetX, targetY, isHeart = false) {
    if (prefersReducedMotion) return;
    const startX = targetX + (Math.random() - 0.5) * 80;
    const color = VIBRANT_COLORS[Math.floor(Math.random() * VIBRANT_COLORS.length)];
    rockets.push({
      x: startX,
      y: ch + 10,
      targetX,
      targetY,
      vx: (targetX - startX) * 0.025,
      vy: -(Math.random() * 3.5 + 9.2),
      color,
      isHeart,
      trail: [],
    });
  }

  function launchFireworksBarrage(count = 6) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const tx = cw * (0.14 + Math.random() * 0.72);
        const ty = ch * (0.12 + Math.random() * 0.36);
        const isHeart = i % 3 === 1;
        launchRocket(tx, ty, isHeart);
        playSoftPop(0.08 + i * 0.01);
      }, i * 290);
    }
  }

  // Opening celebratory sparkles once "ARE YOU READY?" slams in
  setTimeout(() => {
    spawnBurst(cw * 0.5, ch * 0.42, 42, ['#ffd166', '#ff2e93', '#fff3b0', '#00e5c3', '#c77dff'], 1.35);
    spawnHeartFirework(cw * 0.22, ch * 0.28, '#ff2e93', 0.85);
    spawnHeartFirework(cw * 0.78, ch * 0.3, '#ffd166', 0.85);
  }, 1150);

  // Main render loop
  let frame = 0;
  function animateCanvas() {
    frame++;
    ctx.clearRect(0, 0, cw, ch);

    // Draw twinkling stars
    for (const s of stars) {
      const a = s.alpha * (0.55 + 0.45 * Math.sin(frame * s.speed + s.phase));
      ctx.globalAlpha = a;
      ctx.fillStyle = s.hue;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw drifting rose petals
    for (const p of petals) {
      p.sway += 0.018;
      p.x += p.vx + Math.sin(p.sway) * 0.35;
      p.y += p.vy;
      p.rot += p.vRot;
      if (p.y > ch + 20) {
        p.y = -20;
        p.x = Math.random() * cw;
      }
      if (p.x > cw + 20) p.x = -20;
      if (p.x < -20) p.x = cw + 20;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw rising luminous mini-hearts
    for (const h of floatingHearts) {
      h.sway += h.swaySpeed;
      h.y += h.vy;
      const hx = h.x + Math.sin(h.sway) * 18;
      if (h.y < -24) {
        h.y = ch + 24;
        h.x = Math.random() * cw;
      }
      ctx.save();
      ctx.translate(hx, h.y);
      ctx.globalAlpha = h.alpha;
      ctx.fillStyle = h.color;
      const s = h.size;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(s * 0.5, -s * 0.35, s * 1.1, s * 0.2, 0, s);
      ctx.bezierCurveTo(-s * 1.1, s * 0.2, -s * 0.5, -s * 0.35, 0, s * 0.3);
      ctx.fill();
      ctx.restore();
    }

    // Update & draw ascending firework rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 10) r.trail.shift();

      r.x += r.vx;
      r.y += r.vy;
      r.vy *= 0.985;

      // Trail
      for (let j = 0; j < r.trail.length; j++) {
        const pt = r.trail[j];
        ctx.globalAlpha = (j / r.trail.length) * 0.65;
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.2 * (j / r.trail.length), 0, Math.PI * 2);
        ctx.fill();
      }

      if (r.y <= r.targetY || r.vy >= -1.8) {
        if (r.isHeart) {
          spawnHeartFirework(r.x, r.y, r.color, 1.08);
        } else {
          spawnBurst(r.x, r.y, 44, [r.color, '#ffd166', '#fff5d6', '#ff85c0'], 1.25);
        }
        rockets.splice(i, 1);
      }
    }

    // Update & draw sparks
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      const flicker = p.twinkle ? 0.6 + 0.4 * Math.sin(frame * 0.4 + i) : 1;
      const a = Math.max(0, p.life * flicker);
      const rad = p.r * (0.4 + p.life * 0.6);
      // Fast fake glow halo (10x faster than shadowBlur!)
      ctx.globalAlpha = a * 0.24;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, rad * 2.2, 0, Math.PI * 2);
      ctx.fill();
      // Crisp bright spark core
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(animateCanvas);
  }
  requestAnimationFrame(animateCanvas);

  // Tap/click anywhere spawns vibrant sparks
  document.addEventListener('pointerdown', (e) => {
    const tag = e.target.closest('button, a');
    if (tag) return;
    spawnBurst(e.clientX, e.clientY, 18, VIBRANT_COLORS, 0.95);
  });

  // =========================================================================
  // 3. SCROLL PROGRESS, AURORA CHAPTER SHIFT & COLOR BLOOM (rAF-throttled)
  // =========================================================================
  const careSection = document.getElementById('care');
  const chapters = document.querySelectorAll('.chapter');
  let scrollTicking = false;

  function updateScrollEffects() {
    scrollTicking = false;
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
    document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));

    // Scroll-linked color bloom inside "Care & Colours" section
    if (careSection) {
      const rect = careSection.getBoundingClientRect();
      const viewH = window.innerHeight;
      const bloomRaw = 1 - (rect.top - viewH * 0.55) / (viewH * 0.9);
      const bloom = Math.min(1, Math.max(0, bloomRaw));
      document.documentElement.style.setProperty('--bloom', bloom.toFixed(3));
    }
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  updateScrollEffects();

  // Active chapter theme switcher
  const chapterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const theme = entry.target.dataset.theme;
          document.body.dataset.chapter = theme;
          if (theme === 'finale' && !window.__finaleAutoFired) {
            window.__finaleAutoFired = true;
            launchFireworksBarrage(4);
          }
        }
      });
    },
    { threshold: 0.35 }
  );
  chapters.forEach((chEl) => chapterObserver.observe(chEl));

  // Scroll-in element reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // =========================================================================
  // 4. INTERACTIVE "COLOURS YOU BROUGHT" ORBS
  // =========================================================================
  const orbButtons = document.querySelectorAll('.color-orb-btn');
  const shadeName = document.getElementById('shade-name');
  const shadeNote = document.getElementById('shade-note');
  const shadeBox = document.getElementById('shade-reveal-box');
  const colorWash = document.getElementById('color-wash');
  let washTimer = null;

  orbButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      orbButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const shade = btn.dataset.shade;
      const note = btn.dataset.note;
      const orbColor = getComputedStyle(btn).getPropertyValue('--orb').trim();

      shadeName.textContent = shade;
      shadeName.style.color = orbColor;
      shadeNote.textContent = note;
      shadeBox.style.borderColor = orbColor;
      shadeBox.style.background = `radial-gradient(circle at 50% 0%, ${orbColor}28, rgba(255,255,255,0.05))`;

      // Momentary vibrant wash pulse across viewport
      colorWash.style.background = `radial-gradient(circle at 50% 50%, ${orbColor}38, transparent 68%)`;
      colorWash.style.opacity = '0.9';
      clearTimeout(washTimer);
      washTimer = setTimeout(() => {
        colorWash.style.opacity = '0';
      }, 650);

      // Burst sparks right from the tapped orb
      const rect = btn.getBoundingClientRect();
      spawnBurst(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        26,
        [orbColor, '#ffffff', '#ffd166'],
        1.1
      );
      playChimeNote(orbButtons.length ? 440 + [...orbButtons].indexOf(btn) * 70 : 523);
    });
  });

  // =========================================================================
  // 5. ANCIENT BURNT-EDGE LETTER: FLOATING EMBERS & WAX SEAL BREAK
  // =========================================================================
  const emberField = document.getElementById('ember-field');
  if (emberField && !prefersReducedMotion) {
    const emberCount = 24;
    for (let i = 0; i < emberCount; i++) {
      const speck = document.createElement('span');
      speck.className = 'ember-speck';
      const size = Math.random() * 4.5 + 2.2;
      // Distribute sparks mainly along all 4 burnt perimeter edges
      const side = i % 4;
      let left = '50%';
      let top = '50%';
      if (side === 0) {
        // top edge
        left = `${Math.random() * 94 + 3}%`;
        top = `${Math.random() * 8}%`;
      } else if (side === 1) {
        // bottom edge
        left = `${Math.random() * 94 + 3}%`;
        top = `${92 + Math.random() * 8}%`;
      } else if (side === 2) {
        // left edge
        left = `${Math.random() * 6}%`;
        top = `${Math.random() * 92 + 4}%`;
      } else {
        // right edge
        left = `${94 + Math.random() * 6}%`;
        top = `${Math.random() * 92 + 4}%`;
      }
      speck.style.width = `${size}px`;
      speck.style.height = `${size}px`;
      speck.style.left = left;
      speck.style.top = top;
      speck.style.setProperty('--dur', `${Math.random() * 3.8 + 3.2}s`);
      speck.style.setProperty('--del', `${Math.random() * 4.2}s`);
      speck.style.setProperty('--drift', `${(Math.random() - 0.5) * 60}px`);
      emberField.appendChild(speck);
    }
  }

  const waxSealBtn = document.getElementById('wax-seal-btn');
  const parchmentScene = document.getElementById('parchment-scene');
  const openLetter = document.getElementById('open-letter');
  const resealBtn = document.getElementById('reseal-btn');

  if (waxSealBtn && parchmentScene && openLetter) {
    waxSealBtn.addEventListener('click', () => {
      if (parchmentScene.classList.contains('opened')) return;

      const rect = waxSealBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      waxSealBtn.classList.add('cracking');
      playSealBreakSound();
      spawnBurst(cx, cy, 48, ['#ffd166', '#ff8c42', '#ff2e93', '#fff3b0', '#e44a5a'], 1.35);

      setTimeout(() => {
        parchmentScene.classList.add('opened');
        openLetter.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            parchmentScene.classList.add('letter-visible');
            if (resealBtn) resealBtn.hidden = false;
            showToast('Read slowly… every word is straight from my heart ♥', 3600);
          });
        });
      }, 420);
    });
  }

  if (resealBtn && parchmentScene && waxSealBtn && openLetter) {
    resealBtn.addEventListener('click', () => {
      parchmentScene.classList.remove('letter-visible');
      setTimeout(() => {
        parchmentScene.classList.remove('opened');
        waxSealBtn.classList.remove('cracking');
        openLetter.setAttribute('aria-hidden', 'true');
        resealBtn.hidden = true;
      }, 500);
    });
  }

  // =========================================================================
  // 6. LIVE COUNTDOWN TO NEW YEAR 2027
  // =========================================================================
  const hudCountdown = document.getElementById('hud-countdown');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const clockCaption = document.getElementById('clock-caption');
  const clockGrid = document.getElementById('clock-grid');
  let celebratedMidnight = false;

  const targetDate = new Date('2027-01-01T00:00:00');

  function pad(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, '0');
  }

  function tickCountdown() {
    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();

    if (diff <= 0) {
      if (hudCountdown) hudCountdown.textContent = '✨ Happy New Year 2027!';
      if (clockCaption) clockCaption.textContent = 'Happy New Year 2027, Meri Arfu! May every dream bloom for you.';
      if (clockGrid) {
        clockGrid.innerHTML =
          '<span style="font-family:Syne,sans-serif;font-weight:800;font-size:clamp(1.6rem,4.8vw,2.4rem);background:linear-gradient(90deg,#ffd166,#ff2e93,#00e5c3);-webkit-background-clip:text;background-clip:text;color:transparent;">HAPPY 2027!</span>';
      }
      if (!celebratedMidnight) {
        celebratedMidnight = true;
        launchFireworksBarrage(8);
        showToast('🎉 HAPPY NEW YEAR 2027, MERI ARFU!! 🎉', 5500);
      }
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    if (cdHours) cdHours.textContent = pad(hrs);
    if (cdMins) cdMins.textContent = pad(mins);
    if (cdSecs) cdSecs.textContent = pad(secs);

    if (hudCountdown) {
      if (hrs > 24) {
        const days = Math.floor(hrs / 24);
        hudCountdown.textContent = `${days}d ${pad(hrs % 24)}h to 2027`;
      } else {
        hudCountdown.textContent = `${pad(hrs)}:${pad(mins)}:${pad(secs)} to 2027`;
      }
    }
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  // =========================================================================
  // 7. FINALE CELEBRATION BUTTONS
  // =========================================================================
  const btnYes = document.getElementById('btn-yes');
  const btnShy = document.getElementById('btn-shy');
  const finaleActions = document.getElementById('finale-actions');
  const respBox = document.getElementById('celebration-response');
  const respMsg = document.getElementById('resp-message');
  const btnMore = document.getElementById('btn-fireworks-more');

  function triggerFinaleCelebration(text) {
    if (finaleActions) finaleActions.hidden = true;
    if (respMsg) respMsg.textContent = text;
    if (respBox) respBox.hidden = false;
    launchFireworksBarrage(9);
    setTimeout(() => launchFireworksBarrage(6), 1900);
    spawnHeartFirework(cw * 0.5, ch * 0.34, '#ff2e93', 1.45);
    playCelebrationChord();
  }

  if (btnYes) {
    btnYes.addEventListener('click', () => {
      triggerFinaleCelebration(
        "You just made my entire year before it even started. I promise to keep worrying about you, cheering for you, and painting every single day of 2027 in your favourite colours. ♥"
      );
    });
  }

  if (btnShy) {
    btnShy.addEventListener('click', () => {
      triggerFinaleCelebration(
        "Deal! I'll bring the biggest smile (and maybe a tiny bit of nervousness) and say every single word to you in person. Until then — Happy New Year 2027, meri Arfu! ✨"
      );
    });
  }

  if (btnMore) {
    btnMore.addEventListener('click', () => {
      launchFireworksBarrage(7);
      spawnHeartFirework(cw * (0.28 + Math.random() * 0.44), ch * 0.28, '#ff2e93', 1.25);
    });
  }

  // =========================================================================
  // 8. AMBIENT ROMANTIC WEB AUDIO MUSIC BOX (User-Triggered Only)
  // =========================================================================
  const soundToggle = document.getElementById('sound-toggle');
  const soundLabel = document.getElementById('sound-label');
  let audioCtx = null;
  let musicPlaying = false;
  let melodyTimer = null;
  let noteStep = 0;

  // Dreamy romantic progression (Fmaj7 - Em7 - Dm7 - Cmaj7) in Hz
  const melodySeq = [
    349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
    329.63, 392.0, 493.88, 587.33, 493.88, 392.0,
    293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
    261.63, 329.63, 392.0, 493.88, 659.25, 523.25,
  ];

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playChimeNote(freq, gainLevel = 0.055, dur = 1.65) {
    if (!audioCtx || audioCtx.state !== 'running') return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const g2 = audioCtx.createGain();
    g2.gain.value = 0.16;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + dur + 0.05);
    osc2.stop(now + dur + 0.05);
  }

  function playSoftPop(level = 0.06) {
    if (!audioCtx || audioCtx.state !== 'running' || !musicPlaying) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220 + Math.random() * 160, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.16);
    gain.gain.setValueAtTime(level, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  function playSealBreakSound() {
    ensureAudio();
    if (!audioCtx) return;
    setTimeout(() => {
      playChimeNote(523.25, 0.075, 1.4);
      playChimeNote(659.25, 0.06, 1.6);
      playChimeNote(783.99, 0.05, 1.9);
      playChimeNote(1046.5, 0.035, 2.2);
    }, 60);
  }

  function playCelebrationChord() {
    ensureAudio();
    if (!audioCtx) return;
    [261.63, 329.63, 392.0, 493.88, 523.25, 659.25].forEach((f, idx) => {
      setTimeout(() => playChimeNote(f, 0.055, 2.2), idx * 95);
    });
  }

  function startMelody() {
    ensureAudio();
    musicPlaying = true;
    soundToggle.classList.add('playing');
    soundToggle.setAttribute('aria-pressed', 'true');
    soundLabel.textContent = 'Music On';

    clearInterval(melodyTimer);
    playChimeNote(melodySeq[noteStep % melodySeq.length], 0.05, 1.9);
    noteStep++;
    melodyTimer = setInterval(() => {
      if (!musicPlaying) return;
      playChimeNote(melodySeq[noteStep % melodySeq.length], 0.045, 1.95);
      noteStep++;
    }, 560);
  }

  function stopMelody() {
    musicPlaying = false;
    clearInterval(melodyTimer);
    soundToggle.classList.remove('playing');
    soundToggle.setAttribute('aria-pressed', 'false');
    soundLabel.textContent = 'Play Music';
  }

  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      if (musicPlaying) {
        stopMelody();
      } else {
        startMelody();
        showToast('Playing a soft New Year melody for you ♪', 2400);
      }
    });
  }
})();
