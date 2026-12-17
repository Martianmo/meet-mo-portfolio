/* ==========================================================================
   SCROLL PROGRESS INDICATOR
   ========================================================================== */

export class ScrollProgress {
  private bar: HTMLSpanElement | null = null;
  private ticking = false;

  constructor() {
    const progressEl = document.querySelector('.scroll-progress span') as HTMLSpanElement;
    if (!progressEl) return;
    this.bar = progressEl;
    this.bindEvents();
  }

  private bindEvents() {
    window.addEventListener('scroll', () => this.onScroll(), { passive: true });
    this.onScroll(); // Initial
  }

  private onScroll() {
    if (this.ticking || !this.bar) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      this.bar!.style.width = `${Math.min(progress * 100, 100)}%`;
      this.ticking = false;
    });
  }
}