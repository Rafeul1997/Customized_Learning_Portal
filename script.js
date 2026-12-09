let currentSubjectKey = 'mpmc';
let currentTab = 'syllabus';
let activeNoteSub = 0;
let activeQASub = 0;
let activePaperIdx = 0;
let quizState = {
  unit: 'ALL',
  answers: {},
  submitted: false
};

function selectSubject(key) {
  currentSubjectKey = key;
  const sub = SUBJECT_DATA[key];
  document.getElementById('nav-subject-code').textContent = sub.code;
  document.getElementById('nav-subject-title').textContent = sub.title;

  document.getElementById('landing-view').classList.add('hidden');
  document.getElementById('workspace-view').classList.remove('hidden');

  activeNoteSub = 0;
  activeQASub = 0;
  activePaperIdx = 0;
  quizState = { unit: 'ALL', answers: {}, submitted: false };

  switchTab('syllabus');
}

function goHome() {
  document.getElementById('workspace-view').classList.add('hidden');
  document.getElementById('landing-view').classList.remove('hidden');
}

function switchTab(tabName) {
  currentTab = tabName;
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.remove('active');
  });
  document.getElementById(`tab-${tabName}`).classList.add('active');

  if (tabName === 'syllabus') renderSyllabus();
  if (tabName === 'notes') renderNotes();
  if (tabName === 'qa') renderQA();
  if (tabName === 'exam') renderExam();
  if (tabName === 'fullq') renderFullQuestions();
}

/* 1. SYLLABUS RENDERER */
function renderSyllabus() {
  const syl = SUBJECT_DATA[currentSubjectKey].syllabus;
  const container = document.getElementById('tab-syllabus');

  container.innerHTML = `
    <div class="section-header">
      <h2>Course Syllabus: ${syl.title}</h2>
      <p>Structured curriculum, contact hours, course objectives, and reference textbooks.</p>
    </div>

    <div class="meta-grid">
      <div class="meta-box"><span>Course Code</span><strong>${syl.code}</strong></div>
      <div class="meta-box"><span>Semester / Dept</span><strong>${syl.semester}</strong></div>
      <div class="meta-box"><span>Credits & Duration</span><strong>${syl.credits} • ${syl.duration}</strong></div>
      <div class="meta-box"><span>Evaluation Scheme</span><strong>${syl.marks}</strong></div>
    </div>

    <div class="card">
      <h3 style="color:var(--primary); margin-bottom:0.65rem;">Course Objectives</h3>
      <ul class="topic-list">
        ${syl.objectives.map(obj => `<li>${obj}</li>`).join('')}
      </ul>
    </div>

    <h3 style="color:var(--primary); margin: 1.5rem 0 0.85rem 0;">Course Content (Unit-Wise)</h3>
    ${syl.units.map(u => `
      <div class="unit-box">
        <div class="unit-title-row">
          <h3>${u.unit}</h3>
          <span class="unit-hours">${u.hours}</span>
        </div>
        <ul class="topic-list">
          ${u.topics.map(t => `<li>${t}</li>`).join('')}
        </ul>
      </div>
    `).join('')}

    <div class="card">
      <h3 style="color:var(--primary); margin-bottom:0.65rem;">Recommended Reference Books</h3>
      <ol class="topic-list">
        ${syl.books.map(b => `<li>${b}</li>`).join('')}
      </ol>
    </div>
  `;
}

/* 2. NOTES RENDERER (Unit Notes + Instruction Sets + Full Forms) */
function renderNotes() {
  const sub = SUBJECT_DATA[currentSubjectKey];
  const container = document.getElementById('tab-notes');

  const noteTabs = sub.notes.map((n, idx) => ({ label: n.title, type: 'unit', idx }));
  if (sub.inst8086 && sub.inst8086.length) noteTabs.push({ label: '8086 Instruction Set', type: 'inst8086' });
  if (sub.inst8051 && sub.inst8051.length) noteTabs.push({ label: '8051 Instruction Set', type: 'inst8051' });
  if (sub.fullForms && sub.fullForms.length) noteTabs.push({ label: 'Full Forms & Acronyms', type: 'fullforms' });

  if (activeNoteSub >= noteTabs.length) activeNoteSub = 0;
  const current = noteTabs[activeNoteSub];

  let bodyHTML = '';
  if (current.type === 'unit') {
    const unitObj = sub.notes[current.idx];
    bodyHTML = unitObj.sections.map(sec => `
      <div class="card">
        <h3 style="color:var(--primary); margin-bottom:0.75rem;">${sec.heading}</h3>
        <ul class="topic-list">
          ${sec.points.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  } else if (current.type === 'inst8086' || current.type === 'inst8051') {
    const list = current.type === 'inst8086' ? sub.inst8086 : sub.inst8051;
    bodyHTML = `
      <input type="text" class="search-bar" id="inst-search" placeholder="Filter instructions by mnemonic, category, or description..." oninput="filterTable('inst-table', this.value)" />
      <div class="card table-wrap">
        <table id="inst-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Instruction</th>
              <th>Opcode</th>
              <th>Size</th>
              <th>Addressing</th>
              <th>Explanation</th>
            </tr>
          </thead>
          <tbody>
            ${list.map(item => `
              <tr>
                <td><strong>${item.cat}</strong></td>
                <td><code>${item.inst}</code></td>
                <td><code>${item.opcode}</code></td>
                <td>${item.bytes} B</td>
                <td>${item.mode}</td>
                <td>${item.desc}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  } else if (current.type === 'fullforms') {
    bodyHTML = `
      <input type="text" class="search-bar" placeholder="Search abbreviation or full form..." oninput="filterTable('ff-table', this.value)" />
      <div class="card table-wrap">
        <table id="ff-table">
          <thead>
            <tr>
              <th>Processor</th>
              <th>Abbreviation</th>
              <th>Full Form</th>
            </tr>
          </thead>
          <tbody>
            ${sub.fullForms.map(f => `
              <tr>
                <td><span class="unit-hours">${f.chip}</span></td>
                <td><code>${f.abbr}</code></td>
                <td>${f.full}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="section-header">
      <h2>Study Notes &amp; Quick References</h2>
      <p>Comprehensive lecture notes, opcode tables, and essential acronyms.</p>
    </div>
    <div class="sub-nav">
      ${noteTabs.map((t, i) => `
        <button class="pill-btn ${i === activeNoteSub ? 'active' : ''}" onclick="activeNoteSub=${i}; renderNotes();">${t.label}</button>
      `).join('')}
    </div>
    ${bodyHTML}
  `;
}

function filterTable(tableId, query) {
  const q = query.toLowerCase();
  const rows = document.querySelectorAll(`#${tableId} tbody tr`);
  rows.forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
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

  container.innerHTML = `
    <div class="section-header">
      <h2>Question &amp; Answer Set (With Justification)</h2>
      <p>Review solved multiple-choice questions along with conceptual justifications before taking the test.</p>
    </div>

    <div class="sub-nav">
      ${unitKeys.map((u, i) => `
        <button class="pill-btn ${i === activeQASub ? 'active' : ''}" onclick="activeQASub=${i}; renderQA();">${u}</button>
      `).join('')}
    </div>

    <input type="text" class="search-bar" placeholder="Search questions or keywords in ${selectedUnit}..." oninput="filterQACards(this.value)" />

    <div id="qa-list">
      ${questions.map((item, idx) => `
        <div class="qa-card">
          <div class="qa-q">Q${idx + 1}. ${item.q}</div>
          <div class="qa-options">
            ${item.opts.map((opt, oIdx) => `
              <div class="qa-opt ${oIdx === item.ans ? 'correct' : ''}">
                <strong>${letters[oIdx]})</strong> ${opt} ${oIdx === item.ans ? '✓' : ''}
              </div>
            `).join('')}
          </div>
          <div class="justification-box">
            <strong>Justification:</strong> ${item.just}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function filterQACards(query) {
  const q = query.toLowerCase();
  document.querySelectorAll('#qa-list .qa-card').forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

/* 4. INTERACTIVE EXAM / QUIZ PORTION */
function getExamQuestions() {
  const sub = SUBJECT_DATA[currentSubjectKey];
  const unitKeys = Object.keys(sub.mcqs);
  let pool = [];
  if (quizState.unit === 'ALL') {
    unitKeys.forEach(u => {
      sub.mcqs[u].forEach((q, idx) => pool.push({ ...q, uid: `${u}_${idx}`, unitLabel: u }));
    });
  } else if (sub.mcqs[quizState.unit]) {
    sub.mcqs[quizState.unit].forEach((q, idx) => pool.push({ ...q, uid: `${quizState.unit}_${idx}`, unitLabel: quizState.unit }));
  }
  return pool;
}

function renderExam() {
  const sub = SUBJECT_DATA[currentSubjectKey];
  const container = document.getElementById('tab-exam');
  const unitKeys = Object.keys(sub.mcqs);
  const questions = getExamQuestions();
  const letters = ['A', 'B', 'C', 'D'];

  let scoreHTML = '';
  if (quizState.submitted) {
    let correctCount = 0;
    questions.forEach(q => {
      if (quizState.answers[q.uid] === q.ans) correctCount++;
    });
    const pct = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
    scoreHTML = `
      <div class="score-banner">
        <div>
          <h3 style="font-size:1.35rem;">Exam Result: ${correctCount} / ${questions.length} (${pct}%)</h3>
          <p style="opacity:0.9;">Scroll down to review incorrect answers and read their justifications.</p>
        </div>
        <button class="back-btn" onclick="resetExam()">Retake Exam</button>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="section-header">
      <h2>Practice Exam / Self-Assessment Quiz</h2>
      <p>Test your preparation after studying the Q&amp;A sets. Select a unit or attempt the full question bank.</p>
    </div>

    <div class="exam-controls">
      <div>
        <label for="exam-unit-select" style="font-weight:600; margin-right:0.5rem;">Select Module:</label>
        <select id="exam-unit-select" onchange="changeExamUnit(this.value)">
          <option value="ALL" ${quizState.unit === 'ALL' ? 'selected' : ''}>Full Course (${questions.length} Questions)</option>
          ${unitKeys.map(u => `<option value="${u}" ${quizState.unit === u ? 'selected' : ''}>${u}</option>`).join('')}
        </select>
      </div>
      <div style="display:flex; gap:0.6rem;">
        <button class="back-btn" onclick="resetExam()">Reset Answers</button>
        <button class="btn-primary" style="width:auto; padding:0.55rem 1.25rem;" onclick="submitExam()">Submit Exam</button>
      </div>
    </div>

    ${scoreHTML}

    <div>
      ${questions.map((item, idx) => {
        const chosen = quizState.answers[item.uid];
        return `
          <div class="qa-card">
            <div style="font-size:0.78rem; color:var(--accent); font-weight:600; margin-bottom:0.3rem;">${item.unitLabel}</div>
            <div class="qa-q">Q${idx + 1}. ${item.q}</div>
            <div>
              ${item.opts.map((opt, oIdx) => {
                let cls = 'quiz-option-btn';
                if (!quizState.submitted) {
                  if (chosen === oIdx) cls += ' selected';
                } else {
                  if (oIdx === item.ans) cls += ' eval-correct';
                  else if (chosen === oIdx && chosen !== item.ans) cls += ' eval-wrong';
                }
                return `<button class="${cls}" onclick="selectExamOption('${item.uid}', ${oIdx})"><strong>${letters[oIdx]})</strong> ${opt}</button>`;
              }).join('')}
            </div>
            ${quizState.submitted ? `
              <div class="justification-box" style="margin-top:0.75rem;">
                <strong>Justification:</strong> ${item.just}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>

    ${!quizState.submitted ? `
      <div style="text-align:center; margin-top:1.5rem;">
        <button class="btn-primary" style="max-width:280px;" onclick="submitExam()">Submit &amp; View Score</button>
      </div>
    ` : ''}
  `;
}

function changeExamUnit(val) {
  quizState.unit = val;
  quizState.answers = {};
  quizState.submitted = false;
  renderExam();
}

function selectExamOption(uid, optIdx) {
  if (quizState.submitted) return;
  quizState.answers[uid] = optIdx;
  renderExam();
}

function submitExam() {
  quizState.submitted = true;
  renderExam();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetExam() {
  quizState.answers = {};
  quizState.submitted = false;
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
    contentHTML = `
      <div class="card">
        <div class="paper-header">
          <div style="font-weight:700; font-size:1.05rem;">${p.institution}</div>
          <div style="color:var(--primary); font-weight:700; margin-top:0.25rem;">${p.exam}</div>
          <div style="font-size:0.95rem; margin-top:0.2rem;">${p.subject}</div>
          <div class="paper-meta">
            <span>Time Allowed: ${p.time}</span>
            <span>Full Marks: ${p.marks}</span>
          </div>
        </div>
        <p style="font-style:italic; color:var(--text-muted); margin-bottom:1rem;">${p.instructions}</p>

        <div class="group-title">GROUP — A (Objective / Short Explanation Questions)</div>
        ${p.groupA.map(q => `<div class="paper-q">${q}</div>`).join('')}

        <div class="group-title">GROUP — B (Descriptive / Analytical Long Questions)</div>
        ${p.groupB.map(q => `<div class="paper-q">${q}</div>`).join('')}
      </div>
    `;
  } else {
    const lq = sub.longQuestions || {};
    contentHTML = Object.keys(lq).map(unit => `
      <div class="card">
        <h3 style="color:var(--primary); margin-bottom:0.75rem;">${unit} — Descriptive Question Bank</h3>
        <ol class="topic-list">
          ${lq[unit].map(q => `<li>${q}</li>`).join('')}
        </ol>
      </div>
    `).join('');
  }

  container.innerHTML = `
    <div class="section-header">
      <h2>Full Semester &amp; Internal Question Papers</h2>
      <p>Complete exam pattern question papers (60 Marks End-Sem, 20 Marks Internals, and Unit-wise Long Question Bank).</p>
    </div>

    <div class="sub-nav">
      ${papers.map((p, idx) => `
        <button class="pill-btn ${idx === activePaperIdx ? 'active' : ''}" onclick="activePaperIdx=${idx}; renderFullQuestions();">${p.tabLabel}</button>
      `).join('')}
      <button class="pill-btn ${activePaperIdx === papers.length ? 'active' : ''}" onclick="activePaperIdx=${papers.length}; renderFullQuestions();">Unit-Wise Long Question Bank</button>
    </div>

    ${contentHTML}
  `;
}
