const courses = [
  {
    id: 'front', name: 'Frontend dasturlash', icon: 'fa-brands fa-js', months: 8, price: 790000,
    for: 'Sayt va veb-ilovalarning koʻrinadigan qismini yozishni oʻrganmoqchi boʻlganlar uchun.',
    plan: ['HTML va CSS: birinchi sahifa, Flexbox, Grid', 'JavaScript asoslari: oʻzgaruvchilar, sikl, funksiya', 'DOM, hodisalar, formalar bilan ishlash', 'Git va GitHub, ishni topshirish', 'React: komponentlar, state, hooklar', 'API bilan ishlash, fetch, xatolar', 'Kichik jamoaviy loyiha', 'Shaxsiy loyiha va portfolio'],
    mentor: ['Nodira K.', 'Toshkentdagi fintech kompaniyada frontend dasturchi, 6 yil']
  },
  {
    id: 'python', name: 'Python va backend', icon: 'fa-brands fa-python', months: 8, price: 790000,
    for: 'Serverda ishlaydigan qism, maʼlumotlar bazasi va Telegram botlar bilan qiziquvchilar uchun.',
    plan: ['Python asoslari, mantiq, funksiyalar', 'Roʻyxat, lugʻat, fayllar bilan ishlash', 'OOP: klasslar va obyektlar', 'SQL va PostgreSQL', 'Telegram bot yozish', 'Django: modellar, admin panel, shablonlar', 'REST API, autentifikatsiya', 'Shaxsiy loyiha va serverga joylash'],
    mentor: ['Bekzod M.', 'Logistika kompaniyasida backend dasturchi, 5 yil']
  },
  {
    id: 'design', name: 'UI/UX dizayn', icon: 'fa-brands fa-figma', months: 5, price: 650000,
    for: 'Ilova va saytlar qanday koʻrinishi va ishlashini oʻylab topishni oʻrganmoqchilar uchun.',
    plan: ['Kompozitsiya, rang, shrift', 'Figma: freymlar, auto layout, komponentlar', 'Foydalanuvchi bilan suhbat va tadqiqot', 'Prototip va foydalanish testi', 'Portfolio uchun ikkita toʻliq loyiha'],
    mentor: ['Sevinch O.', 'Mustaqil dizayner, bank va doʻkonlar uchun ilovalar']
  },
  {
    id: 'basic', name: 'Kompyuter savodxonligi va Excel', icon: 'fa-solid fa-table', months: 2, price: 390000,
    for: 'Kompyuter bilan endi tanishayotganlar yoki ishda Excel kerak boʻlganlar uchun. Yosh chegarasi yoʻq.',
    plan: ['Fayllar, papkalar, internet va pochta', 'Word: hujjat, xat, rezyume', 'Excel: jadvallar, formulalar, filtr', 'Excel: diagramma va hisobot'],
    mentor: ['Dilshod A.', 'Buxgalter va Excel oʻqituvchisi, 10 yil']
  }
];

const questions = [
  { q: 'Kompyuterda qanchalik ishonchli ishlaysiz?', a: [['Asosan telefondan foydalanaman', { basic: 3 }], ['Word va internet bemalol', { front: 1, python: 1, design: 1 }], ['Dastur oʻrnatish, sozlash qiyin emas', { front: 2, python: 2 }]] },
  { q: 'Sizga nima koʻproq yoqadi?', a: [['Chiroyli narsalar yaratish, rang va shakllar', { design: 3, front: 1 }], ['Masala yechish, mantiq', { python: 3, front: 1 }], ['Natijani darhol ekranda koʻrish', { front: 3 }], ['Ishimni tezroq bajarish', { basic: 3 }]] },
  { q: 'Haftasiga qancha vaqt ajrata olasiz?', a: [['5 soatgacha', { basic: 2, design: 1 }], ['6–10 soat', { front: 1, python: 1, design: 2 }], ['10 soatdan koʻp', { front: 2, python: 2 }]] },
  { q: 'Maqsadingiz nima?', a: [['Yangi kasb va ish', { front: 2, python: 2, design: 2 }], ['Hozirgi ishimda kerak', { basic: 3, python: 1 }], ['Oʻzim uchun qiziq', { design: 1, front: 1, python: 1 }]] }
];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const som = (n) => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' soʻm';
const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3600);
}

// Yangi guruh: kamida 10 kundan keyingi birinchi dushanba
function nextStart() {
  const d = new Date();
  d.setDate(d.getDate() + 10);
  d.setDate(d.getDate() + ((8 - d.getDay()) % 7));
  return d;
}

function renderCourses() {
  const start = nextStart();
  const startText = `${start.getDate()}-${months[start.getMonth()]}`;
  $('#nextStart').innerHTML = `<i class="fa-regular fa-calendar"></i> Keyingi guruhlar <b>${startText}</b>, dushanbadan boshlanadi`;
  $('#courses').innerHTML = courses.map((c) => `
    <article class="course" id="c-${c.id}">
      <div class="course-head">
        <span class="course-icon"><i class="${c.icon}"></i></span>
        <div>
          <h3>${c.name}</h3>
          <p class="muted">${c.for}</p>
        </div>
      </div>
      <dl class="course-meta">
        <div><dt>Davomiyligi</dt><dd>${c.months} oy</dd></div>
        <div><dt>Narxi</dt><dd>${som(c.price)} / oy</dd></div>
        <div><dt>Boshlanishi</dt><dd>${startText}</dd></div>
      </dl>
      <details class="plan">
        <summary>Oyma-oy dastur</summary>
        <ol>${c.plan.map((p) => `<li>${p}</li>`).join('')}</ol>
      </details>
      <div class="mentor"><span class="av">${c.mentor[0][0]}</span><p><b>${c.mentor[0]}</b>${c.mentor[1]}</p></div>
      <button class="btn btn-line btn-block" data-sign="${c.id}">Shu kursga yozilish</button>
    </article>`).join('');
  $('#courseSelect').innerHTML = courses.map((c) => `<option value="${c.id}">${c.name}</option>`).join('') + '<option value="">Hali bilmayman</option>';
}

const answers = [];
function renderQuiz() {
  const step = answers.length;
  if (step < questions.length) {
    const q = questions[step];
    $('#quiz').innerHTML = `
      <p class="q-step">${step + 1} / ${questions.length}</p>
      <h3>${q.q}</h3>
      <div class="q-opts">${q.a.map(([t], i) => `<button class="q-opt" data-a="${i}">${t}</button>`).join('')}</div>
      ${step ? '<button class="q-back" data-back><i class="fa-solid fa-arrow-left"></i> Orqaga</button>' : ''}`;
    return;
  }
  const score = {};
  answers.forEach((a, i) => Object.entries(questions[i].a[a][1]).forEach(([k, v]) => { score[k] = (score[k] || 0) + v; }));
  const best = courses.slice().sort((a, b) => (score[b.id] || 0) - (score[a.id] || 0))[0];
  $('#quiz').innerHTML = `
    <p class="q-step">Natija</p>
    <h3>Sizga «${best.name}» kursidan boshlashni maslahat beramiz</h3>
    <p class="muted">${best.for} ${best.months} oy, ${som(best.price)} / oy. Ikkilanayotgan boʻlsangiz, bepul haftada sinab koʻring.</p>
    <div class="q-actions">
      <button class="btn btn-main" data-sign="${best.id}">Bepul haftaga yozilish</button>
      <button class="btn btn-line" data-restart>Qaytadan</button>
    </div>`;
}

function goSignup(id) {
  $('#courseSelect').value = id;
  $('#yozilish').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => $('#signupForm').elements.name.focus({ preventScroll: true }), 500);
}

document.addEventListener('DOMContentLoaded', () => {
  renderCourses();
  renderQuiz();

  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-sign]');
    if (s) goSignup(s.dataset.sign);
  });

  $('#quiz').addEventListener('click', (e) => {
    const o = e.target.closest('[data-a]');
    if (o) { answers.push(Number(o.dataset.a)); renderQuiz(); }
    if (e.target.closest('[data-back]')) { answers.pop(); renderQuiz(); }
    if (e.target.closest('[data-restart]')) { answers.length = 0; renderQuiz(); }
  });

  $('#signupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.elements.name.value.trim();
    const digits = f.elements.phone.value.replace(/\D/g, '');
    const err = f.querySelector('.form-error');
    if (name.length < 2) { err.textContent = 'Ismingizni yozing.'; f.elements.name.focus(); return; }
    if (!(digits.length === 9 || (digits.length === 12 && digits.startsWith('998')))) {
      err.textContent = 'Telefon raqam toʻliq emas. Masalan: +998 90 123 45 67';
      f.elements.phone.focus();
      return;
    }
    err.textContent = '';
    f.reset();
    toast(`Rahmat, ${name}! Telegram guruh havolasini SMS orqali yuboramiz.`);
  });

  const menuBtn = $('#menuBtn');
  const setMenu = (o) => {
    $('#nav').classList.toggle('open', o);
    menuBtn.setAttribute('aria-expanded', String(o));
    menuBtn.innerHTML = `<i class="fa-solid fa-${o ? 'xmark' : 'bars'}"></i>`;
  };
  menuBtn.addEventListener('click', () => setMenu(!$('#nav').classList.contains('open')));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
});
