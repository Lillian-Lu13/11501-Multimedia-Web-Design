/* ==========================================================
   南台科大車展 STUST Motor Show — 互動功能
   1. 導覽列捲動變色 + 手機選單
   2. 目前區塊導覽高亮
   3. 活動倒數計時
   4. 數字跳動動畫
   5. 捲動進場動畫
   6. 車款分類篩選
   7. 議程分頁切換
   8. 報名表單驗證
   9. 回到頂端按鈕 / 頁尾年份
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. 導覽列 ---------- */
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const backTop = document.getElementById('backTop');

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 50);
    backTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  // 點選選單項目後自動收合（手機版）
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', false);
    });
  });

  /* ---------- 2. 目前所在區塊高亮 ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.querySelectorAll('a').forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(sec => sectionObserver.observe(sec));

  /* ---------- 3. 倒數計時 ---------- */
  // 想改活動日期，只要修改這一行（+08:00 代表台灣時間）
  const eventDate = new Date('2027-03-20T09:00:00+08:00');
  const cd = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    mins: document.getElementById('cd-mins'),
    secs: document.getElementById('cd-secs')
  };
  const pad = n => String(n).padStart(2, '0');

  function updateCountdown() {
    const diff = eventDate - new Date();
    if (diff <= 0) {
      document.getElementById('countdown').innerHTML =
        '<p style="font-size:1.3rem;font-weight:700">🚗 車展進行中，歡迎蒞臨！</p>';
      clearInterval(timer);
      return;
    }
    cd.days.textContent = pad(Math.floor(diff / 86400000));
    cd.hours.textContent = pad(Math.floor(diff / 3600000) % 24);
    cd.mins.textContent = pad(Math.floor(diff / 60000) % 60);
    cd.secs.textContent = pad(Math.floor(diff / 1000) % 60);
  }
  const timer = setInterval(updateCountdown, 1000);
  updateCountdown();

  /* ---------- 4. 數字跳動 ---------- */
  function animateCount(el) {
    const target = Number(el.dataset.count);
    const duration = 1500;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      el.textContent = Math.floor(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString() + '+';
    }
    requestAnimationFrame(step);
  }

  /* ---------- 5. 捲動進場動畫 ---------- */
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      const counter = entry.target.querySelector('[data-count]');
      if (counter) animateCount(counter);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------- 6. 車款篩選 ---------- */
  const filters = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.car-card');
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const type = btn.dataset.filter;
      cards.forEach(card => {
        const show = type === 'all' || card.dataset.category === type;
        card.classList.toggle('hide', !show);
      });
    });
  });

  /* ---------- 7. 議程分頁 ---------- */
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.timeline').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.day).classList.add('active');
    });
  });

  /* ---------- 8. 表單驗證 ---------- */
  const form = document.getElementById('regForm');
  const success = document.getElementById('formSuccess');

  function setError(input, message) {
    const field = input.closest('.field');
    field.classList.toggle('invalid', Boolean(message));
    field.querySelector('.error').textContent = message;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;

    const name = form.name;
    if (name.value.trim() === '') { setError(name, '請輸入姓名'); ok = false; }
    else setError(name, '');

    const email = form.email;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) { setError(email, '請輸入正確的 Email 格式'); ok = false; }
    else setError(email, '');

    const days = form.querySelectorAll('input[name="day"]:checked');
    document.getElementById('dayError').textContent = days.length ? '' : '請至少選擇一個場次';
    if (!days.length) ok = false;

    if (ok) {
      // 這是前端示範：資料不會真的送出。
      // 若要真的收資料，可串接 Google 表單、Formspree 等服務。
      success.hidden = false;
      form.reset();
      setTimeout(() => { success.hidden = true; }, 5000);
    } else {
      success.hidden = true;
    }
  });

  /* ---------- 9. 頁尾年份 ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
});
