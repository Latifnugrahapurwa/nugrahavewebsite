/* =========================================================
   NUGRAHAVE — Interactive Logic (Vanilla JS)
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
      mockupPanel.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });
    mockupWrap.addEventListener('mouseleave', () => {
      mockupPanel.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  // 4. Before / After Interactive Slider
  const baRange = document.getElementById('baRange');
  const baAfter = document.getElementById('baAfter');
  const baHandle = document.getElementById('baHandle');
  const baPills = document.querySelectorAll('.ba-pill');
  const baAfterLabel = document.getElementById('baAfterText');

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
      if (baAfterLabel) baAfterLabel.textContent = pill.dataset.mode;
    });
  });

  // 5. FAQ Accordion
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
    });
  });

  // 6. Download Modal + Copy Path
  const modal = document.getElementById('downloadModal');
  document.querySelectorAll('[data-open-modal]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) modal.classList.add('open');
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', () => {
      if (modal) modal.classList.remove('open');
    });
  });
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.copy;
      navigator.clipboard?.writeText(text).catch(() => {});
      const original = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => btn.textContent = original, 1600);
    });
  });
});
