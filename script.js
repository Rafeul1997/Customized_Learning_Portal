let currentSubjectKey = 'mpmc';
let currentTab = 'syllabus';
let activeNoteSub = 0;
let activePdfIdx = 0;
let activeQASub = 0;
let activePaperIdx = 0;

// Optional: Add free EmailJS keys here for zero-activation instant delivery to any student email.
const EMAILJS_CONFIG = {
  PUBLIC_KEY: '',
  SERVICE_ID: '',
  TEMPLATE_ID: ''
};

let quizState = {
  unit: 'ALL',
  emailInput: '',
  confirmedEmail: '',
  emailError: '',
  answers: {},
  submitted: false,
  emailStatus: '',
  lastPdfFilename: ''
};

document.addEventListener('DOMContentLoaded', function () {
  if (EMAILJS_CONFIG.PUBLIC_KEY && typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
  }
  document.querySelectorAll('.subject-card').forEach(function (card) {
    const key = card.getAttribute('data-subject');
    if (key) {
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectSubject(key);
        }
      });
    }
  });
});

function selectSubject(key) {
  if (typeof SUBJECT_DATA === 'undefined' || !SUBJECT_DATA[key]) {
    alert('Unable to load subject data. Please ensure data.js is in the same folder as index.html.');
    return;
  }
  currentSubjectKey = key;
  const sub = SUBJECT_DATA[key];
  document.getElementById('nav-subject-code').textContent = sub.code;
  document.getElementById('nav-subject-title').textContent = sub.title;

  document.getElementById('landing-view').classList.add('hidden');
  document.getElementById('workspace-view').classList.remove('hidden');

  activeNoteSub = 0;
  activePdfIdx = 0;
  activeQASub = 0;
  activePaperIdx = 0;
  quizState = {
    unit: 'ALL',
    emailInput: quizState.confirmedEmail || '',
    confirmedEmail: quizState.confirmedEmail || '',
    emailError: '',
    answers: {},
    submitted: false,
    emailStatus: '',
    lastPdfFilename: ''
  };

  switchTab('syllabus');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  document.getElementById('workspace-view').classList.add('hidden');
  document.getElementById('landing-view').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchTab(tabName) {
  currentTab = tabName;
  document.querySelectorAll('.nav-tab').forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach(function (panel) {
    panel.classList.remove('active');
  });
  document.getElementById('tab-' + tabName).classList.add('active');

  if (tabName === 'syllabus') renderSyllabus();
  if (tabName === 'overview') renderOverview();
  if (tabName === 'notes') renderNotes();
  if (tabName === 'qa') renderQA();
  if (tabName === 'exam') renderExam();
  if (tabName === 'fullq') renderFullQuestions();
}

/* 1. SYLLABUS RENDERER */
function renderSyllabus() {
  const syl = SUBJECT_DATA[currentSubjectKey].syllabus;
  const container = document.getElementById('tab-syllabus');

  container.innerHTML =
    '<div class="section-header">' +
      '<h2>Course Syllabus: ' + syl.title + '</h2>' +
      '<p>Structured curriculum, contact hours, course objectives, and reference textbooks.</p>' +
    '</div>' +
    '<div class="meta-grid">' +
      '<div class="meta-box"><span>Course Code</span><strong>' + syl.code + '</strong></div>' +
      '<div class="meta-box"><span>Semester / Dept</span><strong>' + syl.semester + '</strong></div>' +
      '<div class="meta-box"><span>Credits &amp; Duration</span><strong>' + syl.credits + ' • ' + syl.duration + '</strong></div>' +
      '<div class="meta-box"><span>Evaluation Scheme</span><strong>' + syl.marks + '</strong></div>' +
    '</div>' +
    '<div class="card">' +
      '<h3 style="color:var(--primary); margin-bottom:0.65rem;">Course Objectives</h3>' +
      '<ul class="topic-list">' +
        syl.objectives.map(function (obj) { return '<li>' + obj + '</li>'; }).join('') +
      '</ul>' +
    '</div>' +
    '<h3 style="color:var(--primary); margin: 1.25rem 0 0.75rem 0;">Course Content (Unit-Wise)</h3>' +
    syl.units.map(function (u) {
      return '<div class="unit-box">' +
        '<div class="unit-title-row">' +
          '<h3>' + u.unit + '</h3>' +
          '<span class="unit-hours">' + u.hours + '</span>' +
        '</div>' +
        '<ul class="topic-list">' +
          u.topics.map(function (t) { return '<li>' + t + '</li>'; }).join('') +
        '</ul>' +
      '</div>';
    }).join('') +
    '<div class="card">' +
      '<h3 style="color:var(--primary); margin-bottom:0.65rem;">Recommended Reference Books</h3>' +
      '<ol class="topic-list">' +
        syl.books.map(function (b) { return '<li>' + b + '</li>'; }).join('') +
      '</ol>' +
    '</div>';
}

/* 2A. OVERVIEW RENDERER (Units 1 to 5 Structured Overview + Instruction Sets) */
function renderOverview() {
  const sub = SUBJECT_DATA[currentSubjectKey];
  const container = document.getElementById('tab-overview');

  const overviewTabs = [];
  sub.notes.forEach(function (n, idx) {
    overviewTabs.push({ label: n.title, type: 'unit', idx: idx });
  });
  if (sub.inst8086 && sub.inst8086.length) overviewTabs.push({ label: '8086 Instruction Set', type: 'inst8086' });
  if (sub.inst8051 && sub.inst8051.length) overviewTabs.push({ label: '8051 Instruction Set', type: 'inst8051' });

  if (activeNoteSub >= overviewTabs.length) activeNoteSub = 0;
  const current = overviewTabs[activeNoteSub];

  let bodyHTML = '';
  if (
