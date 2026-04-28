/* ═══════════════════════════════════════════════════════
   pdf-viewer.js — Visor de PDF com PDF.js
═══════════════════════════════════════════════════════ */

// Configurar worker do PDF.js (CDN)
pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const PV = {
  doc:      null,
  page:     1,
  total:    0,
  scale:    1.2,
  rendering: false,
  canvas:   null,
  ctx:      null,

  init() {
    this.canvas = document.getElementById('pdf-canvas');
    this.ctx    = this.canvas.getContext('2d');
  },

  async loadFromArrayBuffer(ab) {
    try {
      const loadingTask = pdfjsLib.getDocument({ data: ab });
      this.doc   = await loadingTask.promise;
      this.total = this.doc.numPages;
      this.page  = 1;
      this.scale = 1.2;
      await this.render();
      document.getElementById('pdf-placeholder').style.display = 'none';
      this.canvas.style.display = 'block';
      document.getElementById('pdf-goto-input').max = this.total;
    } catch(e) {
      alert('Erro ao carregar PDF: ' + e.message);
    }
  },

  async render() {
    if (!this.doc || this.rendering) return;
    this.rendering = true;

    try {
      const pg      = await this.doc.getPage(this.page);
      const vp      = pg.getViewport({ scale: this.scale });
      this.canvas.width  = vp.width;
      this.canvas.height = vp.height;

      await pg.render({ canvasContext: this.ctx, viewport: vp }).promise;
      this.updateInfo();
    } finally {
      this.rendering = false;
    }
  },

  updateInfo() {
    document.getElementById('pdf-page-info').textContent =
      `p. ${this.page} / ${this.total}`;
    document.getElementById('pdf-zoom-info').textContent =
      Math.round(this.scale * 100) + '%';
  },

  async prevPage() {
    if (this.page > 1) { this.page--; await this.render(); }
  },

  async nextPage() {
    if (this.page < this.total) { this.page++; await this.render(); }
  },

  async zoom(delta) {
    const next = Math.min(3.5, Math.max(0.4, this.scale + delta));
    this.scale = Math.round(next * 100) / 100;
    await this.render();
  },

  async gotoPage(n) {
    const p = parseInt(n, 10);
    if (p >= 1 && p <= this.total) { this.page = p; await this.render(); }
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
  // Setas apenas quando não estiver em input
  if (document.activeElement.tagName === 'INPUT') return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); PV.nextPage(); }
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); PV.prevPage(); }
  if (e.key === '+' || e.key === '=') { e.preventDefault(); PV.zoom(+0.15); }
  if (e.key === '-')                  { e.preventDefault(); PV.zoom(-0.15); }
});

/* ── Inicializar quando DOM pronto ── */
document.addEventListener('DOMContentLoaded', () => PV.init());
