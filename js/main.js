/* =========================================================
   NUGRAHAVE — Interactive Logic (Vanilla JS v2)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Sliding Pill Tab Switcher (Presets <-> Edit / MOGRT)
  const tabBtns = document.querySelectorAll('.tab-btn');
  const indicator = document.querySelector('.tab-indicator');
  const panes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      if (indicator) indicator.style.transform = `translateX(${idx * 100}%)`;
      const target = document.getElementById(btn.dataset.target);
      if (target) target.classList.add('active');
    });
  });

  // 2. Live MOGRT Preview Controls
  const scaleInput = document.getElementById('ctrlScale');
  const blurInput = document.getElementById('ctrlBlur');
  const mogrtText = document.getElementById('mogrtText');
  const swatches = document.querySelectorAll('.swatch');

  function updateMogrt() {
    if (!mogrtText || !scaleInput || !blurInput) return;
    const scale = (scaleInput.value / 100).toFixed(2);
    const blur = blurInput.value;
    mogrtText.style.transform = `scale(${scale})`;
    mogrtText.style.filter = `blur(${blur}px)`;
  }
  if (scaleInput) scaleInput.addEventListener('input', updateMogrt);
  if (blurInput) blurInput.addEventListener('input', updateMogrt);
  swatches.forEach(sw => {
    sw.addEventListener('click', () => {
      if (mogrtText) mogrtText.style.color = sw.dataset.color;
    });
  });

  // 3. Subtle Mouse Parallax on Hero Mockup
  const mockupWrap = document.querySelector('.mockup-wrap');
  const mockupPanel = document.querySelector('.mockup-panel');
  if (mockupWrap && mockupPanel) {
    mockupWrap.addEventListener('mousemove', (e) => {
      const rect = mockupWrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mockupPanel.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    mockupWrap.addEventListener('mouseleave', () => {
      mockupPanel.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  // 4. Synchronized Before / After Interactive Slider
  const baRange = document.getElementById('baRange');
  const baAfter = document.getElementById('baAfter');
  const baHandle = document.getElementById('baHandle');
  const baPills = document.querySelectorAll('.ba-pill');
  const baBeforeHead = document.getElementById('baBeforeHead');
  const baAfterHead = document.getElementById('baAfterHead');
  const baAfterBadge = document.getElementById('baAfterBadge');
  const baAfterDesc = document.getElementById('baAfterDesc');

  const modes = {
    'color': { badge: 'COLOR & GLOW', title: 'CINEMATIC LOOK', desc: 'Kontras tajam, gradasi cyan-violet halus, dan kedalaman warna instan.' },
    'title': { badge: 'KINETIC TITLE', title: 'MOTION TYPE', desc: 'Tipografi kinetik bersih siap edit langsung dari panel MOGRT.' },
    'shake': { badge: 'SHAKE + BLUR', title: 'IMPACT TRANSITION', desc: 'RGB split halus dan directional blur untuk perpindahan klip penuh energi.' }
  };

  if (baRange && baAfter && baHandle) {
    baRange.addEventListener('input', () => {
      const val = baRange.value;
      baAfter.style.clipPath = `inset(0 0 0 ${val}%)`;
      baHandle.style.left = `${val}%`;
    });
  }
  baPills.forEach(pill => {
    pill.addEventListener('click', () => {
      baPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const m = modes[pill.dataset.mode];
      if (!m) return;
      if (baBeforeHead) baBeforeHead.textContent = m.title;
      if (baAfterHead) baAfterHead.textContent = m.title;
      if (baAfterBadge) baAfterBadge.textContent = m.badge;
      if (baAfterDesc) baAfterDesc.textContent = m.desc;
    });
  });

  // 5. Showreel Demo Player
  const playBtn = document.getElementById('reelPlayBtn');
  const reelFill = document.getElementById('reelFill');
  const reelTime = document.getElementById('reelTime');
  let playing = false, sec = 3, timer = null;
  if (playBtn && reelFill && reelTime) {
    playBtn.addEventListener('click', () => {
      playing = !playing;
      playBtn.textContent = playing ? '❚❚' : '▶';
      if (playing) {
        timer = setInterval(() => {
          sec = (sec + 1) % 16;
          reelFill.style.width = `${(sec / 15) * 100}%`;
          reelTime.textContent = `00:${String(sec).padStart(2, '0')} / 00:15`;
        }, 1000);
      } else {
        clearInterval(timer);
      }
    });
  }

  // 6. FAQ Accordion
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.faq-item').classList.toggle('open');
    });
  });

  // 7. Download Modal + Copy Button
  const modal = document.getElementById('downloadModal');
  document.querySelectorAll('[data-open-modal]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) modal.classList.add('open');
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', () => modal?.classList.remove('open'));
  });
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(btn.dataset.copy).catch(() => {});
      const orig = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => btn.textContent = orig, 1600);
    });
  });
});
