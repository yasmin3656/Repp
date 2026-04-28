/* ═══════════════════════════════════════════════════════
   pdf-viewer.js — Visor de PDF com PDF.js
   Agora com rolagem contínua: todas as páginas aparecem em sequência.
═══════════════════════════════════════════════════════ */

// Configurar worker do PDF.js (CDN)
pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const PV = {
  doc: null,
  total: 0,
  scale: 1.2,
  rendering: false,
  pagesWrap: null,
  scrollWrap: null,

  init() {
    this.pagesWrap = document.getElementById('pdf-pages');
    this.scrollWrap = document.getElementById('pdf-canvas-wrap');
  },

  async loadFromArrayBuffer(ab) {
    try {
      const loadingTask = pdfjsLib.getDocument({ data: ab });
      this.doc = await loadingTask.promise;
      this.total = this.doc.numPages;
      this.scale = 1.2;

      document.getElementById('pdf-placeholder').style.display = 'none';
      this.pagesWrap.style.display = 'flex';
      document.getElementById('pdf-goto-input').max = this.total;

      await this.renderAllPages();
      this.scrollWrap.scrollTop = 0;
    } catch(e) {
      alert('Erro ao carregar PDF: ' + e.message);
    }
  },

  async renderAllPages() {
    if (!this.doc || this.rendering) return;
    this.rendering = true;
    this.pagesWrap.innerHTML = '<div class="pdf-loading">Carregando páginas...</div>';

    try {
      const fragment = document.createDocumentFragment();

      for (let pageNum = 1; pageNum <= this.total; pageNum++) {
        const pageShell = document.createElement('section');
        pageShell.className = 'pdf-page-shell';
        pageShell.dataset.page = String(pageNum);

        const pageLabel = document.createElement('div');
        pageLabel.className = 'pdf-page-label mono label-sm';
        pageLabel.textContent = `PÁGINA ${pageNum}`;

        const canvas = document.createElement('canvas');
        canvas.className = 'pdf-page-canvas';

        pageShell.appendChild(pageLabel);
        pageShell.appendChild(canvas);
        fragment.appendChild(pageShell);
      }

      this.pagesWrap.innerHTML = '';
      this.pagesWrap.appendChild(fragment);

      for (let pageNum = 1; pageNum <= this.total; pageNum++) {
        await this.renderPage(pageNum);
      }

      this.updateInfo();
    } finally {
      this.rendering = false;
    }
  },

  async renderPage(pageNum) {
    const pg = await this.doc.getPage(pageNum);
    const vp = pg.getViewport({ scale: this.scale });
    const canvas = this.pagesWrap.querySelector(`.pdf-page-shell[data-page="${pageNum}"] canvas`);
    const ctx = canvas.getContext('2d');

    canvas.width = vp.width;
    canvas.height = vp.height;

    await pg.render({ canvasContext: ctx, viewport: vp }).promise;
  },

  updateInfo() {
    document.getElementById('pdf-page-info').textContent =
      this.total ? `${this.total} páginas · rolagem contínua` : 'PDF sem arquivo';

    document.getElementById('pdf-zoom-info').textContent =
      Math.round(this.scale * 100) + '%';
  },

  async zoom(delta) {
    if (!this.doc) return;

    const currentPage = this.getCurrentVisiblePage();
    const next = Math.min(3.5, Math.max(0.4, this.scale + delta));
    this.scale = Math.round(next * 100) / 100;

    await this.renderAllPages();
    this.gotoPage(currentPage, false);
  },

  gotoPage(n, smooth = true) {
    if (!this.doc) return;

    const p = parseInt(n, 10);
    if (p < 1 || p > this.total) return;

    const target = this.pagesWrap.querySelector(`.pdf-page-shell[data-page="${p}"]`);
    if (target) {
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    }
  },

  getCurrentVisiblePage() {
    if (!this.pagesWrap || !this.scrollWrap) return 1;

    const shells = [...this.pagesWrap.querySelectorAll('.pdf-page-shell')];
    const top = this.scrollWrap.getBoundingClientRect().top;

    let closest = 1;
    let smallestDistance = Infinity;

    shells.forEach(shell => {
      const distance = Math.abs(shell.getBoundingClientRect().top - top);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closest = parseInt(shell.dataset.page, 10);
      }
    });

    return closest;
  },

  prevPage() {
    this.gotoPage(Math.max(1, this.getCurrentVisiblePage() - 1));
  },

  nextPage() {
    this.gotoPage(Math.min(this.total, this.getCurrentVisiblePage() + 1));
  }
};

/* ── Funções globais chamadas pelo HTML ── */
function loadLocalPDF(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => PV.loadFromArrayBuffer(e.target.result);
  reader.readAsArrayBuffer(file);
}

function pdfPrevPage()  { PV.prevPage(); }
function pdfNextPage()  { PV.nextPage(); }
function pdfZoom(d)     { PV.zoom(d); }
function pdfGotoPage()  {
  const val = document.getElementById('pdf-goto-input').value;
  PV.gotoPage(val);
}

/* ── Atalhos de teclado para o PDF ── */
document.addEventListener('keydown', (e) => {
  if (!PV.doc) return;
  if (document.activeElement.tagName === 'INPUT') return;

  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); PV.nextPage(); }
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); PV.prevPage(); }
  if (e.key === '+' || e.key === '=') { e.preventDefault(); PV.zoom(+0.15); }
  if (e.key === '-')                  { e.preventDefault(); PV.zoom(-0.15); }
});

/* ── Inicializar quando DOM pronto ── */
document.addEventListener('DOMContentLoaded', () => PV.init());
