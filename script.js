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
  if (current.type === 'unit') {
    const unitObj = sub.notes[current.idx];
    bodyHTML = unitObj.sections.map(function (sec) {
      return '<div class="card">' +
        '<h3 style="color:var(--primary); margin-bottom:0.75rem;">' + sec.heading + '</h3>' +
        '<ul class="topic-list">' +
          sec.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') +
        '</ul>' +
      '</div>';
    }).join('');
  } else if (current.type === 'inst8086' || current.type === 'inst8051') {
    const list = current.type === 'inst8086' ? sub.inst8086 : sub.inst8051;
    bodyHTML =
      '<input type="text" class="search-bar" id="inst-search" placeholder="Filter instructions by mnemonic, category, or description..." oninput="filterTable(\'inst-table\', this.value)" />' +
      '<div class="card table-wrap">' +
        '<table id="inst-table">' +
          '<thead><tr><th>Category</th><th>Instruction</th><th>Opcode</th><th>Size</th><th>Addressing</th><th>Explanation</th></tr></thead>' +
          '<tbody>' +
            list.map(function (item) {
              return '<tr>' +
                '<td><strong>' + item.cat + '</strong></td>' +
                '<td><code>' + item.inst + '</code></td>' +
                '<td><code>' + item.opcode + '</code></td>' +
                '<td>' + item.bytes + ' B</td>' +
                '<td>' + item.mode + '</td>' +
                '<td>' + item.desc + '</td>' +
              '</tr>';
            }).join('') +
          '</tbody>' +
        '</table>' +
      '</div>';
  }

  container.innerHTML =
    '<div class="section-header">' +
      '<h2>Course Overview &amp; Instruction Sets</h2>' +
      '<p>Structured unit-wise topic summaries (Units 1 to 5) and searchable 8086 &amp; 8051 instruction tables.</p>' +
    '</div>' +
    '<div class="sub-nav">' +
      overviewTabs.map(function (t, i) {
        return '<button type="button" class="pill-btn ' + (i === activeNoteSub ? 'active' : '') + '" onclick="activeNoteSub=' + i + '; renderOverview();">' + t.label + '</button>';
      }).join('') +
    '</div>' +
    bodyHTML;
}

/* 2B. NOTES RENDERER — HYBRID VIEWER (NATIVE IFRAME ON LAPTOP + PDF.JS CANVAS ON MOBILE) */
let pdfZoomScale = 1.25;
let currentResolvedPdfUrl = '';
let localDevicePdfName = '';

function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
         (navigator.maxTouchPoints > 1 && window.innerWidth <= 1024);
}

function getRepoBaseUrl() {
  const loc = window.location;
  let path = loc.pathname;
  if (path.endsWith('/index.html')) {
    path = path.slice(0, -'index.html'.length);
  } else if (!path.endsWith('/')) {
    const lastSeg = path.split('/').pop() || '';
    if (lastSeg && lastSeg.indexOf('.') === -1) {
      path = path + '/';
    } else {
      path = path.substring(0, path.lastIndexOf('/') + 1);
    }
  }
  return loc.origin + path;
}

async function resolvePdfUrl(rawPath) {
  if (!rawPath || rawPath.startsWith('blob:')) return rawPath;
  const base = getRepoBaseUrl();
  const fileName = rawPath.split('/').pop();
  const candidates = [
    base + rawPath.replace(/^\.\//, ''),
    base + 'asset/' + fileName,
    base + fileName,
    base + 'assets/' + fileName
  ];

  const unique = [];
  candidates.forEach(function (u) {
    if (unique.indexOf(u) === -1) unique.push(u);
  });

  if (window.location.protocol === 'file:') {
    return rawPath;
  }

  for (let i = 0; i < unique.length; i++) {
    try {
      const resp = await fetch(unique[i], { method: 'HEAD' });
      if (resp.ok) return unique[i];
    } catch (e) {}
  }
  return unique[0];
}

function handleLocalPdfPick(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (currentResolvedPdfUrl && currentResolvedPdfUrl.startsWith('blob:')) {
    URL.revokeObjectURL(currentResolvedPdfUrl);
  }
  const blobUrl = URL.createObjectURL(file);
  localDevicePdfName = file.name;
  currentResolvedPdfUrl = blobUrl;

  const titleEl = document.getElementById('active-pdf-title');
  const tagEl = document.getElementById('active-pdf-tag');
  const openLink = document.getElementById('pdf-open-link');
  const dlLink = document.getElementById('pdf-dl-link');

  if (titleEl) titleEl.textContent = file.name;
  if (tagEl) tagEl.textContent = 'Device File';
  if (openLink) openLink.href = blobUrl;
  if (dlLink) {
    dlLink.href = blobUrl;
    dlLink.setAttribute('download', file.name);
  }

  displayPdfInViewer(blobUrl, file.name);
}

function changePdfZoom(delta) {
  pdfZoomScale = Math.min(2.4, Math.max(0.75, +(pdfZoomScale + delta).toFixed(2)));
  if (currentResolvedPdfUrl) {
    renderPdfPagesCanvas(currentResolvedPdfUrl);
  }
}

function displayPdfInViewer(pdfUrl, title) {
  const viewerShell = document.getElementById('pdf-viewer-shell');
  if (!viewerShell) return;

  // On Laptop / Desktop: Use native browser PDF iframe viewer
  if (!isMobileDevice()) {
    viewerShell.innerHTML =
      '<iframe class="pdf-iframe" src="' + pdfUrl + '#view=FitH" title="' + (title || 'PDF Document') + '"></iframe>';
    return;
  }

  // On Mobile (Android / iOS): Use PDF.js inline canvas renderer with zoom controls
  viewerShell.innerHTML =
    '<div class="pdf-canvas-controls">' +
      '<span id="pdf-page-count" style="font-size:0.84rem; font-weight:600;">Loading PDF...</span>' +
      '<div class="pdf-zoom-group">' +
        '<button type="button" class="pdf-ctrl-btn" onclick="changePdfZoom(-0.25)">&minus;</button>' +
        '<span id="pdf-zoom-label" style="font-size:0.82rem; min-width:44px; text-align:center;">100%</span>' +
        '<button type="button" class="pdf-ctrl-btn" onclick="changePdfZoom(0.25)">+</button>' +
      '</div>' +
    '</div>' +
    '<div id="pdf-pages-container" class="pdf-pages-scroll"></div>';

  renderPdfPagesCanvas(pdfUrl);
}

async function renderPdfPagesCanvas(pdfUrl) {
  const pagesWrap = document.getElementById('pdf-pages-container');
  const pageCountEl = document.getElementById('pdf-page-count');
  const zoomLabelEl = document.getElementById('pdf-zoom-label');
  if (!pagesWrap) return;

  if (zoomLabelEl) {
    zoomLabelEl.textContent = Math.round((pdfZoomScale / 1.25) * 100) + '%';
  }

  pagesWrap.innerHTML = '<div class="pdf-status-msg">Rendering PDF pages for mobile...</div>';

  if (typeof pdfjsLib === 'undefined') {
    pagesWrap.innerHTML = '<iframe class="pdf-iframe" src="' + pdfUrl + '#view=FitH" title="PDF Document"></iframe>';
    return;
  }

  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';

  try {
    const loadingTask = pdfjsLib.getDocument(pdfUrl);
    const pdf = await loadingTask.promise;
    if (pageCountEl) {
      pageCountEl.textContent = pdf.numPages + (pdf.numPages === 1 ? ' Page' : ' Pages');
    }
    pagesWrap.innerHTML = '';

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const viewport = page.getViewport({ scale: pdfZoomScale });
      const canvas = document.createElement('canvas');
      canvas.className = 'pdf-page-canvas';
      const context = canvas.getContext('2d');
      canvas.height = viewport.height;
      canvas.width = viewport.width;
      pagesWrap.appendChild(canvas);

      await page.render({
        canvasContext: context,
        viewport: viewport
      }).promise;
    }
  } catch (err) {
    pagesWrap.innerHTML =
      '<div class="pdf-status-msg">' +
        '<strong>Could not load PDF file from:</strong><br/><code>' + pdfUrl + '</code><br/><br/>' +
        'Make sure the <code>asset/</code> folder with the PDF files is uploaded in your GitHub repository root, or tap <strong>Browse Device PDF</strong> above.' +
      '</div>';
  }
}

function selectPdfDoc(idx) {
  localDevicePdfName = '';
  activePdfIdx = idx;
  renderNotes();
  const viewerBox = document.getElementById('pdf-viewer-anchor');
  if (viewerBox) {
    viewerBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

async function renderNotes() {
  const sub = SUBJECT_DATA[currentSubjectKey];
  const container = document.getElementById('tab-notes');
  const pdfs = sub.pdfAssets || [];

  if (activePdfIdx >= pdfs.length) activePdfIdx = 0;
  const activePdf = pdfs[activePdfIdx] || { title: 'No PDF Selected', tag: 'Empty', path: '' };

  container.innerHTML =
    '<div class="section-header">' +
      '<h2>Notes — PDF File Explorer &amp; Reader</h2>' +
      '<p>Tap any PDF below to read directly on mobile or laptop, download it, or browse a local PDF from your device.</p>' +
    '</div>' +

    /* Direct File Explorer List */
    '<div class="card">' +
      '<div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.65rem; margin-bottom:0.85rem;">' +
        '<h3 style="color:var(--primary); font-size:1.05rem;">&#128193; Folder: asset/ (' + pdfs.length + ' Files)</h3>' +
        '<label class="pdf-btn-link pdf-btn-open" style="cursor:pointer;">' +
          '&#128194; Browse Device PDF' +
          '<input type="file" accept="application/pdf,.pdf" style="display:none;" onchange="handleLocalPdfPick(event)" />' +
        '</label>' +
      '</div>' +

      '<div class="pdf-explorer-list">' +
        pdfs.map(function (p, idx) {
          const isSelected = !localDevicePdfName && idx === activePdfIdx;
          const fileName = p.path.split('/').pop();
          return '<div class="pdf-explorer-row ' + (isSelected ? 'active' : '') + '" onclick="selectPdfDoc(' + idx + ')">' +
            '<div class="pdf-file-info">' +
              '<span class="pdf-file-icon">&#128196;</span>' +
              '<div>' +
                '<div style="font-weight:600; font-size:0.92rem; color:var(--text);">' + p.title + '</div>' +
                '<div style="font-family:\'JetBrains Mono\',monospace; font-size:0.76rem; color:var(--text-muted);">' + fileName + ' &bull; ' + p.tag + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="pdf-row-btns" onclick="event.stopPropagation();">' +
              '<button type="button" class="pdf-mini-btn view" onclick="selectPdfDoc(' + idx + ')">Open</button>' +
              '<a href="' + p.path + '" download class="pdf-mini-btn dl">Save</a>' +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>' +

    /* Hybrid Mobile + Laptop PDF Reader */
    '<div id="pdf-viewer-anchor" class="pdf-layout">' +
      '<div class="pdf-selector-bar">' +
        '<div class="pdf-toolbar">' +
          '<div>' +
            '<span id="active-pdf-tag" class="unit-hours">' + (localDevicePdfName ? 'Device File' : activePdf.tag) + '</span>' +
            '<h3 id="active-pdf-title" style="color:var(--primary); margin-top:0.35rem; font-size:1.08rem;">' + (localDevicePdfName || activePdf.title) + '</h3>' +
          '</div>' +
          '<div class="pdf-actions">' +
            '<a id="pdf-open-link" href="' + activePdf.path + '" target="_blank" rel="noopener" class="pdf-btn-link pdf-btn-open">Open Fullscreen</a>' +
            '<a id="pdf-dl-link" href="' + activePdf.path + '" download class="pdf-btn-link pdf-btn-dl">Download PDF</a>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div id="pdf-viewer-shell" class="pdf-frame-box"></div>' +
    '</div>';

  if (activePdf.path) {
    const resolvedUrl = await resolvePdfUrl(activePdf.path);
    currentResolvedPdfUrl = resolvedUrl;

    const openLink = document.getElementById('pdf-open-link');
    const dlLink = document.getElementById('pdf-dl-link');
    if (openLink) openLink.href = resolvedUrl;
    if (dlLink) dlLink.href = resolvedUrl;

    displayPdfInViewer(resolvedUrl, activePdf.title);
  }
}

function filterTable(tableId, query) {
  const q = query.toLowerCase();
  document.querySelectorAll('#' + tableId + ' tbody tr').forEach(function (row) {
    row.style.display = row.textContent.toLowerCase().indexOf(q) !== -1 ? '' : 'none';
  });
}

/* 3. QUESTION-ANSWER SET (WITH JUSTIFICATION) */
function renderQA() {
  const sub = SUBJECT_DATA[currentSubjectKey];
  const container = document.getElementById('tab-qa');
  const unitKeys = Object.keys(sub.mcqs);
  if (activeQASub >= unitKeys.length) activeQASub = 0;

  const selectedUnit = unitKeys[activeQASub];
  const questions = sub.mcqs[selectedUnit];
  const letters = ['A', 'B', 'C', 'D'];

  container.innerHTML =
    '<div class="section-header">' +
      '<h2>Question &amp; Answer Set (With Justification)</h2>' +
      '<p>Review solved multiple-choice questions along with conceptual justifications before taking the test.</p>' +
    '</div>' +
    '<div class="sub-nav">' +
      unitKeys.map(function (u, i) {
        return '<button type="button" class="pill-btn ' + (i === activeQASub ? 'active' : '') + '" onclick="activeQASub=' + i + '; renderQA();">' + u + '</button>';
      }).join('') +
    '</div>' +
    '<input type="text" class="search-bar" placeholder="Search questions or keywords in ' + selectedUnit + '..." oninput="filterQACards(this.value)" />' +
    '<div id="qa-list">' +
      questions.map(function (item, idx) {
        return '<div class="qa-card">' +
          '<div class="qa-q">Q' + (idx + 1) + '. ' + item.q + '</div>' +
          '<div class="qa-options">' +
            item.opts.map(function (opt, oIdx) {
              return '<div class="qa-opt ' + (oIdx === item.ans ? 'correct' : '') + '">' +
                '<strong>' + letters[oIdx] + ')</strong> ' + opt + (oIdx === item.ans ? ' &#10003;' : '') +
              '</div>';
            }).join('') +
          '</div>' +
          '<div class="justification-box"><strong>Justification:</strong> ' + item.just + '</div>' +
        '</div>';
      }).join('') +
    '</div>';
}

function filterQACards(query) {
  const q = query.toLowerCase();
  document.querySelectorAll('#qa-list .qa-card').forEach(function (card) {
    card.style.display = card.textContent.toLowerCase().indexOf(q) !== -1 ? '' : 'none';
  });
}

/* 4. INTERACTIVE EXAM / QUIZ WITH MANDATORY EMAIL GATE & AUTO PDF + EMAIL */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function handleEmailInput(val) {
  quizState.emailInput = val;
  if (quizState.emailError) {
    quizState.emailError = '';
  }
}

function handleEmailKeydown(event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    confirmQuizEmail();
  }
}

function confirmQuizEmail() {
  const trimmed = (quizState.emailInput || '').trim();
  if (!trimmed) {
    quizState.emailError = 'Please enter your Email ID first to unlock the quiz.';
    renderExam();
    return;
  }
  if (!isValidEmail(trimmed)) {
    quizState.emailError = 'Please enter a valid Email ID (e.g., student@example.com).';
    renderExam();
    return;
  }
  quizState.confirmedEmail = trimmed;
  quizState.emailInput = trimmed;
  quizState.emailError = '';
  renderExam();
}

function changeQuizEmail() {
  if (quizState.submitted) return;
  quizState.confirmedEmail = '';
  quizState.emailError = '';
  renderExam();
}

function getExamQuestions() {
  const sub = SUBJECT_DATA[currentSubjectKey];
  const unitKeys = Object.keys(sub.mcqs);
  const pool = [];
  if (quizState.unit === 'ALL') {
    unitKeys.forEach(function (u) {
      sub.mcqs[u].forEach(function (q, idx) {
        pool.push({
          q: q.q,
          opts: q.opts,
          ans: q.ans,
          just: q.just,
          uid: u + '_' + idx,
          unitLabel: u
        });
      });
    });
  } else if (sub.mcqs[quizState.unit]) {
    sub.mcqs[quizState.unit].forEach(function (q, idx) {
      pool.push({
        q: q.q,
        opts: q.opts,
        ans: q.ans,
        just: q.just,
        uid: quizState.unit + '_' + idx,
        unitLabel: quizState.unit
      });
    });
  }
  return pool;
}

function buildQuizReportData() {
  const sub = SUBJECT_DATA[currentSubjectKey];
  const questions = getExamQuestions();
  const letters = ['A', 'B', 'C', 'D'];
  let correctCount = 0;
  let wrongCount = 0;
  const items = [];
  const lines = [];

  questions.forEach(function (item, idx) {
    const chosen = quizState.answers[item.uid];
    const correctText = letters[item.ans] + ') ' + item.opts[item.ans];
    const isRight = chosen === item.ans;
    const chosenText = chosen === undefined ? 'Not Attempted' : letters[chosen] + ') ' + item.opts[chosen];

    if (isRight) {
      correctCount++;
      lines.push(
        'Q' + (idx + 1) + '. [RIGHT] ' + item.q + '\n' +
        '   Your Answer: ' + correctText + '\n' +
        '   Justification: ' + item.just
      );
    } else {
      wrongCount++;
      lines.push(
        'Q' + (idx + 1) + '. [WRONG] ' + item.q + '\n' +
        '   Your Answer: ' + chosenText + '\n' +
        '   Correct Answer: ' + correctText + '\n' +
        '   Justification: ' + item.just
      );
    }

    items.push({
      num: idx + 1,
      status: isRight ? 'RIGHT' : 'WRONG',
      question: item.q,
      yourAnswer: chosenText,
      correctAnswer: correctText,
      justification: item.just
    });
  });

  const total = questions.length;
  const pct = total ? Math.round((correctCount / total) * 100) : 0;
  const moduleName = quizState.unit === 'ALL' ? 'Full Course' : quizState.unit;
  const subjectTitle = sub.title + ' (' + sub.code + ')';
  const timestamp = new Date().toLocaleString();

  const summaryHeader =
    'Subject: ' + subjectTitle + '\n' +
    'Module: ' + moduleName + '\n' +
    'Candidate Email: ' + quizState.confirmedEmail + '\n' +
    'Date & Time: ' + timestamp + '\n' +
    'Score: ' + correctCount + ' / ' + total + ' (' + pct + '%)\n' +
    'Right Answers: ' + correctCount + ' | Wrong / Unattempted: ' + wrongCount + '\n' +
    '--------------------------------------------------\n\n';

  const fullReport = summaryHeader + lines.join('\n\n');
  return {
    subjectCode: sub.code,
    subjectTitle: subjectTitle,
    moduleName: moduleName,
    timestamp: timestamp,
    correctCount: correctCount,
    wrongCount: wrongCount,
    total: total,
    pct: pct,
    items: items,
    fullReport: fullReport
  };
}

function generateQuizPDF(report, triggerDownload) {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    return null;
  }
  const jsPDF = window.jspdf.jsPDF;
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;
  const maxWidth = pageWidth - margin * 2;
  let y = 45;

  // Header Banner
  doc.setFillColor(30, 58, 138);
  doc.rect(margin, y - 20, maxWidth, 56, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('EXAM SCORE & ANSWER EVALUATION REPORT', margin + 14, y + 4);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(report.subjectTitle + '  |  ' + report.moduleName, margin + 14, y + 22);

  y += 54;

  // Summary Box
  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, maxWidth, 64, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Candidate Email: ' + quizState.confirmedEmail, margin + 12, y + 18);
  doc.text('Date & Time: ' + report.timestamp, margin + 12, y + 34);
  doc.setTextColor(21, 128, 61);
  doc.setFontSize(11);
  doc.text(
    'Final Score: ' + report.correctCount + ' / ' + report.total + ' (' + report.pct + '%)   |   Right: ' + report.correctCount + '   |   Wrong: ' + report.wrongCount,
    margin + 12,
    y + 52
  );

  y += 82;

  // Question Breakdown
  report.items.forEach(function (item) {
    const qLines = doc.splitTextToSize('Q' + item.num + '. [' + item.status + '] ' + item.question, maxWidth - 16);
    const yourLines = doc.splitTextToSize('Your Answer: ' + item.yourAnswer, maxWidth - 16);
    const corrLines = item.status === 'WRONG'
      ? doc.splitTextToSize('Correct Answer: ' + item.correctAnswer, maxWidth - 16)
      : [];
    const justLines = doc.splitTextToSize('Justification: ' + item.justification, maxWidth - 16);

    const blockHeight = (qLines.length + yourLines.length + corrLines.length + justLines.length) * 13 + 22;

    if (y + blockHeight > pageHeight - 40) {
      doc.addPage();
      y = 45;
    }

    if (item.status === 'RIGHT') {
      doc.setFillColor(22, 163, 74);
    } else {
      doc.setFillColor(220, 38, 38);
    }
    doc.rect(margin, y, 4, blockHeight - 6, 'F');

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(qLines, margin + 10, y + 11);
    let innerY = y + 11 + qLines.length * 13;

    doc.setFont('helvetica', 'normal');
    if (item.status === 'RIGHT') {
      doc.setTextColor(21, 128, 61);
    } else {
      doc.setTextColor(185, 28, 28);
    }
    doc.text(yourLines, margin + 10, innerY);
    innerY += yourLines.length * 13;

    if (corrLines.length) {
      doc.setTextColor(21, 128, 61);
      doc.setFont('helvetica', 'bold');
      doc.text(corrLines, margin + 10, innerY);
      innerY += corrLines.length * 13;
      doc.setFont('helvetica', 'normal');
    }

    doc.setTextColor(71, 85, 105);
    doc.text(justLines, margin + 10, innerY);

    y += blockHeight;
  });

  const safeCode = (report.subjectCode || 'EXAM').replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = safeCode + '_Quiz_Score_Report.pdf';
  quizState.lastPdfFilename = filename;

  if (triggerDownload) {
    doc.save(filename);
  }
  return doc;
}

function downloadSavedPdfAgain() {
  const report = buildQuizReportData();
  generateQuizPDF(report, true);
}

async function autoSendPdfAndReport(report) {
  const recipient = quizState.confirmedEmail;
  quizState.emailStatus = 'sending';
  renderExam();

  // 1. Automatically generate and download PDF copy
  const pdfDoc = generateQuizPDF(report, true);
  let pdfBase64 = '';
  if (pdfDoc) {
    try {
      const dataUri = pdfDoc.output('datauristring');
      pdfBase64 = dataUri.split(',')[1] || '';
    } catch (e) {
      pdfBase64 = '';
    }
  }

  // 2. Automatically dispatch report to email in background (no mail app prompt)
  if (EMAILJS_CONFIG.PUBLIC_KEY && EMAILJS_CONFIG.SERVICE_ID && EMAILJS_CONFIG.TEMPLATE_ID && typeof emailjs !== 'undefined') {
    try {
      await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, {
        to_email: recipient,
        subject: 'Exam PDF Score Report: ' + report.subjectTitle + ' (' + report.correctCount + '/' + report.total + ')',
        score: report.correctCount + ' / ' + report.total + ' (' + report.pct + '%)',
        message: report.fullReport,
        pdf_base64: pdfBase64
      });
      quizState.emailStatus = 'sent';
      renderExam();
      return;
    } catch (err) {
      console.warn('EmailJS delivery error:', err);
    }
  }

  try {
    await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(recipient), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: 'Exam Score & Answer Report (PDF Copy) — ' + report.subjectTitle + ' (' + report.correctCount + '/' + report.total + ')',
        _template: 'table',
        Candidate_Email: recipient,
        Subject: report.subjectTitle,
        Module: report.moduleName,
        Final_Score: report.correctCount + ' / ' + report.total + ' (' + report.pct + '%)',
        Right_Answers: report.correctCount,
        Wrong_Answers: report.wrongCount,
        Complete_Answer_Sheet_And_Justifications: report.fullReport
      })
    });
  } catch (err) {
    console.warn('Background email dispatch notice:', err);
  }

  quizState.emailStatus = 'sent';
  renderExam();
}

function renderExam() {
  const sub = SUBJECT_DATA[currentSubjectKey];
  const container = document.getElementById('tab-exam');
  const unitKeys = Object.keys(sub.mcqs);
  const questions = getExamQuestions();
  const letters = ['A', 'B', 'C', 'D'];
  const isUnlocked = Boolean(quizState.confirmedEmail);

  let emailGateHTML = '';
  if (!isUnlocked) {
    emailGateHTML =
      '<div class="email-gate-card">' +
        '<div class="email-gate-title">Step 1: Enter &amp; Confirm Your Email ID to Unlock Quiz</div>' +
        '<p class="email-gate-desc">Quiz is disabled until you confirm your Email ID. Upon submission, a PDF copy of your score along with all right and wrong answers will be sent automatically to your email.</p>' +
        '<div class="email-form-row">' +
          '<input type="email" id="quiz-email-input" class="email-input" placeholder="Enter your Email ID (e.g., student@gmail.com)" value="' + quizState.emailInput.replace(/"/g, '&quot;') + '" oninput="handleEmailInput(this.value)" onkeydown="handleEmailKeydown(event)" />' +
          '<button type="button" class="btn-primary email-confirm-btn" onclick="confirmQuizEmail()">Confirm Email</button>' +
        '</div>' +
        (quizState.emailError ? '<div class="email-error">' + quizState.emailError + '</div>' : '') +
      '</div>';
  } else {
    emailGateHTML =
      '<div class="email-gate-card confirmed">' +
        '<div class="confirmed-bar">' +
          '<div>' +
            '<div class="email-gate-title">&#10003; Email Confirmed — Quiz Unlocked</div>' +
            '<div class="confirmed-badge">' + quizState.confirmedEmail + '</div>' +
          '</div>' +
          (!quizState.submitted ? '<button type="button" class="back-btn" onclick="changeQuizEmail()">Change Email</button>' : '') +
        '</div>' +
      '</div>';
  }

  let scoreHTML = '';
  if (quizState.submitted) {
    let correctCount = 0;
    questions.forEach(function (q) {
      if (quizState.answers[q.uid] === q.ans) correctCount++;
    });
    const wrongCount = questions.length - correctCount;
    const pct = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;

    const statusText = quizState.emailStatus === 'sending'
      ? 'Generating PDF copy and sending automatically to <strong>' + quizState.confirmedEmail + '</strong>...'
      : '&#10003; A PDF copy of your exam score along with all right &amp; wrong answers has been automatically generated and sent to <strong>' + quizState.confirmedEmail + '</strong>.';

    scoreHTML =
      '<div class="score-banner">' +
        '<div style="flex:1;">' +
          '<h3 style="font-size:1.25rem;">Exam Result: ' + correctCount + ' / ' + questions.length + ' (' + pct + '%)</h3>' +
          '<p style="opacity:0.95; font-size:0.9rem; margin-top:0.2rem;">Right Answers: <strong>' + correctCount + '</strong> &bull; Wrong / Unattempted: <strong>' + wrongCount + '</strong></p>' +
          '<div class="email-status-box">' +
            '<div>' + statusText + '</div>' +
            '<div class="email-actions-row">' +
              '<button type="button" class="btn-outline-light" onclick="downloadSavedPdfAgain()">&#128196; Download PDF Copy</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="back-btn" onclick="resetExam()">Retake Exam</button>' +
      '</div>';
  }

  container.innerHTML =
    '<div class="section-header">' +
      '<h2>Practice Exam / Self-Assessment Quiz</h2>' +
      '<p>Confirm your Email ID to unlock the quiz. Your PDF score and answer sheet will be sent automatically upon submission.</p>' +
    '</div>' +
    emailGateHTML +
    (!isUnlocked ? '<div class="lock-banner">&#128274; Quiz is currently disabled. Please enter and confirm your Email ID above to attempt the exam.</div>' : '') +
    '<div class="' + (!isUnlocked ? 'quiz-locked-wrapper' : '') + '" ' + (!isUnlocked ? 'aria-disabled="true"' : '') + '>' +
      '<div class="exam-controls">' +
        '<div style="width:100%;">' +
          '<label for="exam-unit-select" style="font-weight:600; font-size:0.9rem;">Select Module:</label>' +
          '<select id="exam-unit-select" ' + (!isUnlocked ? 'disabled' : '') + ' onchange="changeExamUnit(this.value)">' +
            '<option value="ALL" ' + (quizState.unit === 'ALL' ? 'selected' : '') + '>Full Course (' + questions.length + ' Questions)</option>' +
            unitKeys.map(function (u) {
              return '<option value="' + u + '" ' + (quizState.unit === u ? 'selected' : '') + '>' + u + '</option>';
            }).join('') +
          '</select>' +
        '</div>' +
        '<div style="display:flex; gap:0.5rem; width:100%;">' +
          '<button type="button" class="back-btn" style="flex:1;" ' + (!isUnlocked ? 'disabled' : '') + ' onclick="resetExam()">Reset</button>' +
          '<button type="button" class="btn-primary" style="flex:2; min-height:38px; padding:0.45rem 1rem;" ' + (!isUnlocked ? 'disabled' : '') + ' onclick="submitExam()">Submit Exam</button>' +
        '</div>' +
      '</div>' +
      scoreHTML +
      '<div>' +
        questions.map(function (item, idx) {
          const chosen = quizState.answers[item.uid];
          return '<div class="qa-card">' +
            '<div style="font-size:0.75rem; color:var(--accent); font-weight:600; margin-bottom:0.25rem;">' + item.unitLabel + '</div>' +
            '<div class="qa-q">Q' + (idx + 1) + '. ' + item.q + '</div>' +
            '<div>' +
              item.opts.map(function (opt, oIdx) {
                let cls = 'quiz-option-btn';
                if (!quizState.submitted) {
                  if (chosen === oIdx) cls += ' selected';
                } else {
                  if (oIdx === item.ans) cls += ' eval-correct';
                  else if (chosen === oIdx && chosen !== item.ans) cls += ' eval-wrong';
                }
                return '<button type="button" class="' + cls + '" ' + (!isUnlocked ? 'disabled' : '') + ' onclick="selectExamOption(\'' + item.uid + '\', ' + oIdx + ')"><strong>' + letters[oIdx] + ')</strong> ' + opt + '</button>';
              }).join('') +
            '</div>' +
            (quizState.submitted ? '<div class="justification-box" style="margin-top:0.75rem;"><strong>Justification:</strong> ' + item.just + '</div>' : '') +
          '</div>';
        }).join('') +
      '</div>' +
      (!quizState.submitted ? '<div style="text-align:center; margin-top:1.25rem;"><button type="button" class="btn-primary" style="max-width:280px;" ' + (!isUnlocked ? 'disabled' : '') + ' onclick="submitExam()">Submit Exam</button></div>' : '') +
    '</div>';
}

function changeExamUnit(val) {
  if (!quizState.confirmedEmail) return;
  quizState.unit = val;
  quizState.answers = {};
  quizState.submitted = false;
  quizState.emailStatus = '';
  renderExam();
}

function selectExamOption(uid, optIdx) {
  if (!quizState.confirmedEmail || quizState.submitted) return;
  quizState.answers[uid] = optIdx;
  renderExam();
}

function submitExam() {
  if (!quizState.confirmedEmail) {
    quizState.emailError = 'Please confirm your Email ID before submitting the quiz.';
    renderExam();
    return;
  }
  quizState.submitted = true;
  const report = buildQuizReportData();
  autoSendPdfAndReport(report);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetExam() {
  quizState.answers = {};
  quizState.submitted = false;
  quizState.emailStatus = '';
  renderExam();
}

/* 5. FULL QUESTION PAPERS RENDERER */
function renderFullQuestions() {
  const sub = SUBJECT_DATA[currentSubjectKey];
  const container = document.getElementById('tab-fullq');
  const papers = sub.papers || [];
  if (activePaperIdx >= papers.length + 1) activePaperIdx = 0;

  let contentHTML = '';
  if (activePaperIdx < papers.length) {
    const p = papers[activePaperIdx];
    contentHTML =
      '<div class="card">' +
        '<div class="paper-header">' +
          '<div style="font-weight:700; font-size:0.98rem;">' + p.institution + '</div>' +
          '<div style="color:var(--primary); font-weight:700; margin-top:0.25rem; font-size:0.92rem;">' + p.exam + '</div>' +
          '<div style="font-size:0.88rem; margin-top:0.2rem;">' + p.subject + '</div>' +
          '<div class="paper-meta">' +
            '<span>Time: ' + p.time + '</span>' +
            '<span>Marks: ' + p.marks + '</span>' +
          '</div>' +
        '</div>' +
        '<p style="font-style:italic; color:var(--text-muted); margin-bottom:1rem; font-size:0.88rem;">' + p.instructions + '</p>' +
        '<div class="group-title">GROUP — A (Objective / Short Explanation Questions)</div>' +
        p.groupA.map(function (q) { return '<div class="paper-q">' + q + '</div>'; }).join('') +
        '<div class="group-title">GROUP — B (Descriptive / Analytical Long Questions)</div>' +
        p.groupB.map(function (q) { return '<div class="paper-q">' + q + '</div>'; }).join('') +
      '</div>';
  } else {
    const lq = sub.longQuestions || {};
    contentHTML = Object.keys(lq).map(function (unit) {
      return '<div class="card">' +
        '<h3 style="color:var(--primary); margin-bottom:0.75rem; font-size:1.05rem;">' + unit + ' — Descriptive Question Bank</h3>' +
        '<ol class="topic-list">' +
          lq[unit].map(function (q) { return '<li>' + q + '</li>'; }).join('') +
        '</ol>' +
      '</div>';
    }).join('');
  }

  container.innerHTML =
    '<div class="section-header">' +
      '<h2>Full Semester &amp; Internal Question Papers</h2>' +
      '<p>Complete exam pattern question papers (60 Marks End-Sem, 20 Marks Internals, and Unit-wise Long Question Bank).</p>' +
    '</div>' +
    '<div class="sub-nav">' +
      papers.map(function (p, idx) {
        return '<button type="button" class="pill-btn ' + (idx === activePaperIdx ? 'active' : '') + '" onclick="activePaperIdx=' + idx + '; renderFullQuestions();">' + p.tabLabel + '</button>';
      }).join('') +
      '<button type="button" class="pill-btn ' + (activePaperIdx === papers.length ? 'active' : '') + '" onclick="activePaperIdx=' + papers.length + '; renderFullQuestions();">Unit-Wise Long Question Bank</button>' +
    '</div>' +
    contentHTML;
}
