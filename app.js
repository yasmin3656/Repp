/* ═══════════════════════════════════════════════════════
   app.js — Lógica principal do Tutor de Análise Funcional
═══════════════════════════════════════════════════════ */

const App = {

  theme: localStorage.getItem('af-theme') || 'dark',

  applyTheme() {
    document.body.dataset.theme = this.theme;
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.textContent = this.theme === 'dark' ? '☀️ Tema claro' : '🌙 Tema escuro';
    }
  },

  toggleTheme() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('af-theme', this.theme);
    this.applyTheme();
  },

  initResizablePanels() {
    const resizer = document.getElementById('panel-resizer');
    const tutor = document.getElementById('tutor-panel');
    if (!resizer || !tutor) return;

    const savedWidth = localStorage.getItem('af-tutor-panel-width');
    if (savedWidth) {
      document.documentElement.style.setProperty('--panel-tutor', savedWidth + 'px');
    }

    let dragging = false;

    const resize = (clientX) => {
      const min = 300;
      const max = Math.round(window.innerWidth * 0.72);
      const width = Math.min(max, Math.max(min, clientX));
      document.documentElement.style.setProperty('--panel-tutor', width + 'px');
      localStorage.setItem('af-tutor-panel-width', String(width));
    };

    resizer.addEventListener('mousedown', (e) => {
      dragging = true;
      document.body.classList.add('resizing');
      e.preventDefault();
    });

    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      resize(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      dragging = false;
      document.body.classList.remove('resizing');
    });
  },

  activeDay: null,
  activeTab: 'resumo',
  progress:  JSON.parse(localStorage.getItem('af-progress') || '{}'),
  expanded:  {},
  shown:     {},
  examOpen:  {},

  saveProgress() {
    localStorage.setItem('af-progress', JSON.stringify(this.progress));
  },

  toggleProgress(key) {
    this.progress[key] = !this.progress[key];
    this.saveProgress();
  },

  completedDays() {
    return DAYS.filter(d => this.progress[`day${d.day}`]).length;
  },

  /* ── NAVEGAÇÃO ── */
  showView(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  },

  goHome() {
    this.showView('view-home');
    this.renderHome();
  },

  goDay(dayNum) {
    this.activeDay = dayNum;
    this.activeTab = 'resumo';
    this.expanded  = {};
    this.shown     = {};
    this.showView('view-day');
    this.renderDay();
  },

  goExam() {
    if (this.completedDays() < 2) return;
    this.examOpen = {};
    this.showView('view-exam');
    this.renderExam();
  },

  /* ══════════════════════════════════════════
     HOME
  ══════════════════════════════════════════ */
  renderHome() {
    /* dots de progresso */
    const dotsEl = document.getElementById('progress-dots');
    dotsEl.innerHTML = DAYS.map(d => {
      const done = this.progress[`day${d.day}`];
      return `
        <div class="dot-item">
          <div class="dot ${done ? 'done' : ''}" style="color:${d.accent}"></div>
          <span class="mono label-sm" style="color:${done ? d.accent : '#5a5040'}">Dia ${d.day}</span>
        </div>`;
    }).join('');

    document.getElementById('progress-label').textContent =
      `${this.completedDays()}/3 concluídos`;

    /* cards dos dias */
    const list = document.getElementById('day-list');
    list.innerHTML = DAYS.map(d => {
      const done = this.progress[`day${d.day}`];
      const tags = d.sections.map(s =>
        `<span class="day-tag">${s}</span>`
      ).join('');
      return `
        <div class="day-card ${done ? 'done' : ''}"
             style="--accent:${d.accent}"
             onclick="App.goDay(${d.day})">
          <div class="day-card-top">
            <div>
              <div class="mono label-sm" style="color:${d.accent};letter-spacing:.1em;margin-bottom:4px">
                DIA ${d.day}${done ? ' · ✓ CONCLUÍDO' : ''}
              </div>
              <div class="day-card-title">${d.title}</div>
              <div class="day-card-subtitle">${d.subtitle}</div>
            </div>
            <span class="day-card-arrow">→</span>
          </div>
          <div class="day-tags">${tags}</div>
        </div>`;
    }).join('');

    /* card da avaliação */
    const locked = this.completedDays() < 2;
    list.innerHTML += `
      <div class="day-card" style="--accent:#b45309;border-left-color:${locked ? 'var(--border2)' : '#b45309'};
           opacity:${locked ? .45 : 1};cursor:${locked ? 'not-allowed' : 'pointer'}"
           onclick="App.goExam()">
        <div class="day-card-top">
          <div>
            <div class="mono label-sm" style="color:#b45309;letter-spacing:.1em;margin-bottom:4px">
              AVALIAÇÃO FINAL${locked ? ' · BLOQUEADO' : ''}
            </div>
            <div class="day-card-title">5 Questões Dissertativas</div>
            <div class="day-card-subtitle">Nível pós-graduação · Integra os 3 capítulos</div>
          </div>
          <span class="day-card-arrow">→</span>
        </div>
        ${locked ? '<div class="mono label-sm" style="color:#4a4038;margin-top:4px">Complete ao menos 2 dias para desbloquear</div>' : ''}
      </div>`;
  },

  /* ══════════════════════════════════════════
     DAY VIEW
  ══════════════════════════════════════════ */
  renderDay() {
    const d = DAYS.find(x => x.day === this.activeDay);

    /* header */
    document.getElementById('day-header-info').innerHTML = `
      <div style="border-left:2px solid ${d.accent};padding-left:12px">
        <div class="mono label-sm" style="color:${d.accent};letter-spacing:.1em">DIA ${d.day}</div>
        <div class="day-title">${d.title}</div>
      </div>`;

    /* tab bar */
    const tabs = [
      { id: 'resumo',    label: 'RESUMO'     },
      { id: 'questoes',  label: 'QUESTÕES'   },
      { id: 'exercicios',label: 'EXERCÍCIOS' }
    ];
    document.getElementById('tab-bar').innerHTML = tabs.map(tb => `
      <button class="tab-btn ${this.activeTab === tb.id ? 'active' : ''}"
              style="${this.activeTab === tb.id ? `--accent:${d.accent}` : ''}"
              onclick="App.setTab('${tb.id}')">
        ${tb.label}
      </button>`).join('');

    /* conteúdo */
    this.renderTabContent(d);
  },

  setTab(tabId) {
    this.activeTab = tabId;
    this.renderDay();
  },

  renderTabContent(d) {
    const el = document.getElementById('tab-content');

    if (this.activeTab === 'resumo') {
      const done = this.progress[`day${d.day}`];
      el.innerHTML = `
        <div class="card">
          <pre class="summary-pre">${d.summary}</pre>
          <button class="btn-mark ${done ? 'done' : ''}"
                  onclick="App.markDay(${d.day})">
            ${done ? '✓ DIA CONCLUÍDO' : 'MARCAR COMO CONCLUÍDO'}
          </button>
        </div>`;
    }

    else if (this.activeTab === 'questoes') {
      el.innerHTML = d.questions.map((q, i) => {
        const hk = `h_${d.day}_${i}`, ak = `a_${d.day}_${i}`;
        const hOpen = this.expanded[hk], aOpen = this.shown[ak];
        return `
          <div class="card">
            <div class="q-label" style="color:${d.accent}">QUESTÃO ${i + 1}</div>
            <p class="q-text">${q.q}</p>
            <div class="q-btns">
              <button class="btn-hint ${hOpen ? 'open' : ''}"
                      onclick="App.toggleHint('${hk}')">
                ${hOpen ? 'OCULTAR DICA' : 'VER DICA'}
              </button>
              <button class="btn-ans ${aOpen ? 'open' : ''}"
                      onclick="App.toggleAns('${ak}')">
                ${aOpen ? 'OCULTAR SOLUÇÃO' : 'VER SOLUÇÃO'}
              </button>
            </div>
            ${hOpen ? `
              <div class="hint-box">
                <div class="hint-label">DICA</div>
                <div class="hint-text">${q.hint}</div>
              </div>` : ''}
            ${aOpen ? `
              <div class="ans-box">
                <div class="ans-label">SOLUÇÃO</div>
                <pre class="ans-text">${q.answer}</pre>
              </div>` : ''}
          </div>`;
      }).join('');
    }

    else if (this.activeTab === 'exercicios') {
      const items = d.exercises.map((ex, i) => {
        const key  = `ex_${d.day}_${i}`;
        const done = this.progress[key];
        return `
          <div class="ex-item">
            <div class="ex-checkbox ${done ? 'done' : ''}"
                 style="${done ? `--accent:${d.accent};border-color:${d.accent};color:${d.accent}` : ''}"
                 onclick="App.markEx('${key}')">
              ${done ? '✓' : ''}
            </div>
            <div>
              <div class="ex-num" style="color:${d.accent}">EX. ${ex.num}</div>
              <div class="ex-text">${ex.text}</div>
            </div>
          </div>`;
      }).join('');

      el.innerHTML = `
        <div class="card">
          <div class="ex-list-label">EXERCÍCIOS DO LIVRO — DIA ${d.day}</div>
          ${items}
        </div>`;
    }
  },

  toggleHint(key) {
    this.expanded[key] = !this.expanded[key];
    const d = DAYS.find(x => x.day === this.activeDay);
    this.renderTabContent(d);
  },

  toggleAns(key) {
    this.shown[key] = !this.shown[key];
    const d = DAYS.find(x => x.day === this.activeDay);
    this.renderTabContent(d);
  },

  markDay(dayNum) {
    this.toggleProgress(`day${dayNum}`);
    const d = DAYS.find(x => x.day === dayNum);
    this.renderTabContent(d);
    /* atualiza o tab-bar para refletir sem perder posição */
    this.renderDay();
  },

  markEx(key) {
    this.toggleProgress(key);
    const d = DAYS.find(x => x.day === this.activeDay);
    this.renderTabContent(d);
  },

  /* ══════════════════════════════════════════
     EXAM VIEW
  ══════════════════════════════════════════ */
  renderExam() {
    const list = document.getElementById('exam-list');
    list.innerHTML = FINAL_EXAM.map((item, i) => {
      const open  = this.examOpen[i];
      const isHard = item.dif === 'Difícil' || item.dif === 'Alto nível';
      return `
        <div class="card exam-item">
          <div class="exam-top">
            <span class="exam-n">QUESTÃO ${item.n}</span>
            <div class="exam-tags">
              <span class="exam-topic">${item.topic}</span>
              <span class="exam-dif ${isHard ? 'hard' : 'medium'}">${item.dif}</span>
            </div>
          </div>
          <p class="exam-q">${item.q}</p>
          <button class="btn-exam-hint ${open ? 'open' : ''}"
                  onclick="App.toggleExam(${i})">
            ${open ? 'OCULTAR ORIENTAÇÕES' : 'VER ORIENTAÇÕES'}
          </button>
          ${open ? `<div class="exam-hint-box">${item.hint}</div>` : ''}
        </div>`;
    }).join('');
  },

  toggleExam(i) {
    this.examOpen[i] = !this.examOpen[i];
    this.renderExam();
  }
};

/* ── Função global para o botão voltar no HTML ── */
function goHome() { App.goHome(); }

/* ── Boot ── */
document.addEventListener('DOMContentLoaded', () => {
  App.applyTheme();
  App.initResizablePanels();
  App.goHome();
});
