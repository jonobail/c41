// C41 — reusable UI pieces: Slider, Sheet, toast, ChipGroup, Toggle, icons.
// No dependencies. All components return/own a root element (`.el`).

/* ------------------------------------------------------------------ icons */

const S = (body, vb = '0 0 24 24', sw = '1.5') =>
  `<svg viewBox="${vb}" width="24" height="24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

export const ICONS = {
  image: S('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="8.8" cy="9.8" r="1.5"/><path d="M20.5 15.8l-4.8-4.8L6.5 19.5"/>'),
  plus: S('<path d="M12 5v14M5 12h14"/>'),
  camera: S('<path d="M4 8h3l1.5-2.2h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 4 8z"/><circle cx="12" cy="13" r="3.4"/>'),
  compare: S('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M12 3v18"/>'),
  info: S('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".7" fill="currentColor" stroke="none"/>'),
  shuffle: S('<path d="M3.5 7.5h3.2c4.2 0 6.1 9 10.6 9h3.2"/><path d="M3.5 16.5h3.2c1.6 0 2.9-1.4 3.9-3.2M13.4 9.8c1-1.4 2.2-2.3 3.9-2.3h3.2"/><path d="M18.2 5.2L20.5 7.5l-2.3 2.3M18.2 14.2l2.3 2.3-2.3 2.3"/>'),
  close: S('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
  check: S('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  share: S('<path d="M12 4v11.5M8 8l4-4 4 4"/><path d="M6 12H5a1.5 1.5 0 0 0-1.5 1.5v5A1.5 1.5 0 0 0 5 20h14a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 19 12h-1"/>'),
  download: S('<path d="M12 4v11.5M8 11.5l4 4 4-4"/><path d="M5 19.5h14"/>'),
  reset: S('<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.2v3.8h3.8"/>'),
  film: S('<rect x="4.5" y="3.5" width="15" height="17" rx="1.5"/><path d="M8 3.5v17M16 3.5v17M4.5 8h3.5M4.5 12h3.5M4.5 16h3.5M16 8h3.5M16 12h3.5M16 16h3.5"/>'),
  sliders: S('<path d="M4.5 6.5h9M17.5 6.5h2M4.5 12h3M11.5 12h8M4.5 17.5h11M19.5 17.5h0"/><circle cx="15.5" cy="6.5" r="1.8"/><circle cx="9.5" cy="12" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>'),
  wand: S('<path d="M12 3.5l1.6 4.9 4.9 1.6-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6z"/><path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>'),
  more: S('<circle cx="6" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.3" fill="currentColor" stroke="none"/>'),
  trash: S('<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/><path d="M10 11v5.5M14 11v5.5"/>'),
  sparkle: S('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5"/>'),
  undo: S('<path d="M8.5 13.5L4 9l4.5-4.5"/><path d="M4 9h10.5a5 5 0 0 1 0 10H11"/>'),
  redo: S('<path d="M15.5 13.5L20 9l-4.5-4.5"/><path d="M20 9H9.5a5 5 0 0 0 0 10H13"/>'),
  histogram: S('<path d="M3.5 19h17"/><path d="M4.5 19v-3.5c2 0 3-8.5 5-8.5s2.5 5 4.5 5 2.5-3.5 4.5-3.5V19"/>'),
  clipping: S('<path d="M12 4.5L3.8 18.8h16.4L12 4.5z"/><path d="M12 10.2v3.8"/><circle cx="12" cy="16.4" r=".65" fill="currentColor" stroke="none"/>'),
  rotateL: S('<path d="M7.5 8.5A6.5 6.5 0 1 1 6 14"/><path d="M7.5 4.5v4h4"/>'),
  rotateR: S('<path d="M16.5 8.5A6.5 6.5 0 1 0 18 14"/><path d="M16.5 4.5v4h-4"/>'),
  flipH: S('<path d="M12 4v16" stroke-dasharray="2 2"/><path d="M8.5 8L4.5 12l4 4z"/><path d="M15.5 8l4 4-4 4z"/>'),
  flipV: S('<path d="M4 12h16" stroke-dasharray="2 2"/><path d="M8 8.5L12 4.5l4 4z"/><path d="M8 15.5l4 4 4-4z"/>'),
  crop: S('<path d="M6.5 3.5v14h14"/><path d="M3.5 6.5h14v14"/>'),
  sun: S('<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  curve: S('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 19C9 19 10 5 20 5"/><circle cx="10.5" cy="12" r="1.5" fill="currentColor"/>'),
  palette: S('<circle cx="12" cy="12" r="8.5"/><circle cx="9.2" cy="9.5" r="1" fill="currentColor"/><circle cx="14.2" cy="8.5" r="1" fill="currentColor"/><circle cx="16.2" cy="12.5" r="1" fill="currentColor"/><circle cx="8.5" cy="14" r="1" fill="currentColor"/>'),
  detail: S('<path d="M12 3.5l7.5 14.5h-15L12 3.5z"/>'),
  search: S('<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5l4.2 4.2"/>'),
  bookmark: S('<path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"/>'),
  keyboard: S('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M10.5 10h.01M14 10h.01M17 10h.01M7 14h10"/>'),
  zoomIn: S('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M11 8v6M8 11h6"/>'),
  zoomOut: S('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M8 11h6"/>'),
  expand: S('<path d="M6 14l6-6 6 6"/>'),
  flipCam: S('<path d="M18.5 8.5A7 7 0 0 0 6.2 7.2L4.5 9"/><path d="M4.5 5.2V9h3.8"/><path d="M5.5 15.5a7 7 0 0 0 12.3 1.3l1.7-1.8"/><path d="M19.5 18.8V15h-3.8"/>'),
  flash: S('<path d="M13 3L5.5 13.5H12L11 21l7.5-10.5H12L13 3z"/>'),
  grid: S('<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>'),
  timer: S('<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 1.5M9.5 3h5"/>'),
  lens: S('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2"/>'),
  // Camera bodies — clean architectural line drawings
  'body-slr': S('<path d="M6 13h36a2.5 2.5 0 0 1 2.5 2.5v16A2.5 2.5 0 0 1 42 34H6a2.5 2.5 0 0 1-2.5-2.5v-16A2.5 2.5 0 0 1 6 13z"/><path d="M16.5 13l3.2-5.5h8.6L31.5 13"/><circle cx="24" cy="23.5" r="6.8"/><circle cx="24" cy="23.5" r="3.2"/><path d="M7.5 10.2h4.5"/>', '0 0 48 40', '1.35'),
  'body-rangefinder': S('<rect x="4" y="11" width="40" height="22" rx="2.5"/><circle cx="21" cy="22" r="7"/><circle cx="21" cy="22" r="3.4"/><rect x="33.5" y="14.5" width="6.5" height="4" rx=".8"/><path d="M33 8.5h6"/>', '0 0 48 40', '1.35'),
  'body-compact': S('<rect x="5" y="10.5" width="38" height="21" rx="6"/><circle cx="27.5" cy="21" r="5.8"/><circle cx="27.5" cy="21" r="2.4"/><rect x="10" y="14.2" width="6.5" height="3.6" rx=".8"/><path d="M35 8h4.5"/>', '0 0 48 40', '1.35'),
  'body-medium': S('<rect x="10" y="12" width="28" height="23" rx="2"/><path d="M13.5 12V6h21v6"/><circle cx="24" cy="24.5" r="6.8"/><circle cx="24" cy="24.5" r="3.2"/>', '0 0 48 40', '1.35'),
  'body-toy': S('<rect x="7" y="12" width="34" height="21" rx="3.5"/><circle cx="24" cy="22.5" r="7.5"/><circle cx="24" cy="22.5" r="4"/><path d="M15 12l2.5-4.5h13L33 12"/>', '0 0 48 40', '1.35'),
  'body-fisheye': S('<rect x="6" y="12" width="36" height="21" rx="4.5"/><circle cx="24" cy="22.5" r="9"/><circle cx="24" cy="22.5" r="4.2"/><rect x="9.5" y="15" width="4.5" height="3.2" rx=".8"/><path d="M34 9.2h4.5"/>', '0 0 48 40', '1.35'),
  'body-multilens': S('<rect x="6" y="10.5" width="36" height="23" rx="3.5"/><circle cx="19.2" cy="17.5" r="3.2"/><circle cx="28.8" cy="17.5" r="3.2"/><circle cx="19.2" cy="26.5" r="3.2"/><circle cx="28.8" cy="26.5" r="3.2"/><path d="M33.5 8h4.5"/>', '0 0 48 40', '1.35'),
  'body-pano': S('<rect x="3.5" y="13.5" width="41" height="17" rx="3.5"/><circle cx="24" cy="22" r="5.2"/><circle cx="24" cy="22" r="2.2"/><path d="M7 10.5h3.5M37.5 10.5H41"/>', '0 0 48 40', '1.35'),
  'body-spinner': S('<rect x="11" y="7.5" width="26" height="16" rx="3.5"/><circle cx="24" cy="15.5" r="4.2"/><path d="M20.5 23.5L19 34h10l-1.5-10.5"/><path d="M8 30a19 5 0 0 0 32 0"/>', '0 0 48 40', '1.35'),
  'body-none': S('<rect x="7" y="10" width="34" height="22" rx="2.5" stroke-dasharray="3 3"/><path d="M18 21h12"/>', '0 0 48 40', '1.35'),
};

export function icon(name, cls = '') {
  const svg = ICONS[name] || ICONS.image;
  return cls ? svg.replace('<svg ', `<svg class="${cls}" `) : svg;
}

/* --------------------------------------------------------------- helpers */

export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'text') el.textContent = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const prefersReducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------- Slider */

/**
 * Touch slider with RELATIVE drag (grab anywhere on the track, the value moves by
 * the finger's delta — never jumps), bipolar fill for ±ranges, double-tap reset.
 *
 * new Slider({ label, min, max, step, value, defaultValue, bipolar, format, onInput, onChange })
 */
export class Slider {
  constructor(opts) {
    this.min = opts.min ?? 0;
    this.max = opts.max ?? 1;
    this.step = opts.step ?? 0.01;
    this.defaultValue = opts.defaultValue ?? (opts.bipolar ? 0 : this.min);
    this.bipolar = !!opts.bipolar;
    this.format = opts.format || ((v) => v.toFixed(2));
    this.onInput = opts.onInput || (() => {});
    this.onChange = opts.onChange || (() => {});
    this.sensitivity = opts.sensitivity ?? 1; // 1 = full track width spans full range
    this.value = this._quant(opts.value ?? this.defaultValue);

    this.readout = h('output', { class: 'slider-value' });
    this.head = h('div', { class: 'slider-head' },
      h('span', { class: 'slider-label', text: opts.label || '' }),
      h('span', { class: 'slider-spacer' }),
      this.readout);
    this.fill = h('div', { class: 'slider-fill' });
    this.thumb = h('div', { class: 'slider-thumb' });
    const ticks = h('div', { class: 'slider-ticks', 'aria-hidden': 'true' });
    const rail = h('div', {
      class: 'slider-rail' + (opts.railClass ? ` ${opts.railClass}` : ''),
      style: opts.gradient ? { background: opts.gradient } : null,
    }, this.fill);
    this.track = h('div', {
      class: 'slider-track' + (this.bipolar ? ' is-bipolar' : '') + (opts.gradient ? ' has-gradient' : ''),
      role: 'slider',
      tabindex: '0',
      'aria-label': opts.label || '',
      'aria-valuemin': String(this.min),
      'aria-valuemax': String(this.max),
    }, rail, ticks, this.thumb);
    if (this.bipolar) ticks.append(h('i', { class: 'tick-centre' }));
    this.el = h('div', { class: 'slider' }, this.head, this.track);

    this._bind();
    this._paint();
  }

  _quant(v) {
    const s = this.step;
    v = clamp(v, this.min, this.max);
    return s ? Math.round(v / s) * s : v;
  }

  set(v, { emit = false, commit = false } = {}) {
    const q = this._quant(v);
    const changed = Math.abs(q - this.value) > 1e-9;
    this.value = q;
    this._paint();
    if (emit && changed) this.onInput(this.value);
    if (commit) this.onChange(this.value);
  }

  reset() {
    this.set(this.defaultValue, { emit: true, commit: true });
    this.el.classList.add('did-reset');
    setTimeout(() => this.el.classList.remove('did-reset'), 350);
  }

  _frac(v) { return (v - this.min) / (this.max - this.min || 1); }

  _paint() {
    const f = this._frac(this.value);
    if (this.bipolar) {
      const c = this._frac(clamp(0, this.min, this.max));
      const a = Math.min(c, f), b = Math.max(c, f);
      this.fill.style.left = `${a * 100}%`;
      this.fill.style.width = `${(b - a) * 100}%`;
    } else {
      this.fill.style.left = '0%';
      this.fill.style.width = `${f * 100}%`;
    }
    this.thumb.style.left = `${f * 100}%`;
    const txt = this.format(this.value);
    this.readout.textContent = txt;
    this.track.setAttribute('aria-valuenow', String(+this.value.toFixed(4)));
    this.track.setAttribute('aria-valuetext', txt);
    this.el.classList.toggle('is-default', Math.abs(this.value - this.defaultValue) < 1e-9);
  }

  _bind() {
    const t = this.track;
    let drag = null;
    let lastTap = 0;

    t.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, v0: this.value, w: t.getBoundingClientRect().width || 1, engaged: false, moved: 0 };
      try { t.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      this.el.classList.add('is-active');
    });
    t.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x0;
      drag.moved = Math.max(drag.moved, Math.abs(dx), Math.abs(e.clientY - drag.y0));
      if (!drag.engaged) {
        if (Math.abs(dx) < 4) return;
        drag.engaged = true;
        drag.x0 = e.clientX; // start from here so the slop doesn't jump the value
        return;
      }
      // Fine control: dragging vertically away from the track slows the slider down
      // (like iOS scrubbing) — up to 8x finer.
      const off = Math.abs(e.clientY - drag.y0);
      const fine = off > 60 ? clamp(1 - (off - 60) / 200, 0.125, 1) : 1;
      if (fine !== drag.fine) {
        // rebase so changing speed doesn't jump
        if (drag.fine != null) { drag.v0 = this.value; drag.x0 = e.clientX; }
        drag.fine = fine;
      }
      const range = this.max - this.min;
      const v = drag.v0 + ((e.clientX - drag.x0) / drag.w) * range * this.sensitivity * fine;
      this.set(v, { emit: true });
    });
    const end = (e, cancelled) => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag;
      drag = null;
      this.el.classList.remove('is-active');
      if (cancelled) {
        // Browser took the gesture (vertical scroll): undo any tiny accidental move.
        if (!d.engaged) return;
        this.onChange(this.value);
        return;
      }
      if (d.engaged) { this.onChange(this.value); return; }
      if (d.moved < 10) {
        const now = performance.now();
        if (now - lastTap < 320) { lastTap = 0; this.reset(); }
        else lastTap = now;
      }
    };
    t.addEventListener('pointerup', (e) => end(e, false));
    t.addEventListener('pointercancel', (e) => end(e, true));
    t.addEventListener('lostpointercapture', (e) => { if (drag && e.pointerId === drag.id) end(e, false); });

    t.addEventListener('keydown', (e) => {
      const big = (this.max - this.min) / 10;
      const st = this.step || (this.max - this.min) / 100;
      let v = null;
      switch (e.key) {
        case 'ArrowRight': case 'ArrowUp': v = this.value + (e.shiftKey ? big : st); break;
        case 'ArrowLeft': case 'ArrowDown': v = this.value - (e.shiftKey ? big : st); break;
        case 'PageUp': v = this.value + big; break;
        case 'PageDown': v = this.value - big; break;
        case 'Home': v = this.min; break;
        case 'End': v = this.max; break;
        case 'Delete': case 'Backspace': case '0': this.reset(); e.preventDefault(); return;
        default: return;
      }
      e.preventDefault();
      this.set(v, { emit: true, commit: true });
    });
  }
}

/* ---------------------------------------------------------------- Toggle */

export class Toggle {
  constructor({ label, value = false, onChange }) {
    this.value = !!value;
    this.onChange = onChange || (() => {});
    this.btn = h('button', { class: 'switch', type: 'button', role: 'switch', 'aria-label': label },
      h('span', { class: 'switch-knob' }));
    this.el = h('div', { class: 'toggle-row' }, h('span', { class: 'slider-label', text: label }), h('span', { class: 'slider-spacer' }), this.btn);
    this.btn.addEventListener('click', () => { this.set(!this.value); this.onChange(this.value); });
    this.set(this.value);
  }
  set(v) {
    this.value = !!v;
    this.btn.setAttribute('aria-checked', String(this.value));
  }
}

/* ------------------------------------------------------------- ChipGroup */

export class ChipGroup {
  /** items: [{ id, label, swatch? }] */
  constructor({ items, value, onChange, label = '', className = '' }) {
    this.onChange = onChange || (() => {});
    this.el = h('div', { class: `chips ${className}`, role: 'radiogroup', 'aria-label': label });
    this.buttons = new Map();
    for (const it of items) {
      const b = h('button', { class: 'chip', type: 'button', role: 'radio', dataset: { id: it.id } },
        it.swatch ? h('i', { class: 'chip-swatch', style: { background: it.swatch } }) : null,
        it.label);
      b.addEventListener('click', () => {
        if (this.value === it.id) return;
        this.set(it.id);
        this.onChange(it.id);
      });
      this.buttons.set(it.id, b);
      this.el.append(b);
    }
    this.set(value);
  }
  set(id) {
    this.value = id;
    for (const [k, b] of this.buttons) b.setAttribute('aria-checked', String(k === id));
  }
}

/* ----------------------------------------------------------------- Sheet */

let sheetStack = 0;

/**
 * Bottom sheet with backdrop. Swipe the grabber/header (or the body when scrolled to top)
 * down to dismiss; tap the backdrop to dismiss. new Sheet({ title, content, onClose, dismissible })
 */
export class Sheet {
  constructor({ title = '', content = null, onClose = null, dismissible = true, className = '' } = {}) {
    this.onClose = onClose;
    this.dismissible = dismissible;
    this.titleEl = h('h2', { class: 'sheet-title', text: title });
    this.closeBtn = h('button', { class: 'icon-btn sheet-close', type: 'button', 'aria-label': 'Close', html: icon('close') });
    this.body = h('div', { class: 'sheet-body' });
    if (content) this.body.append(content);
    this.panel = h('div', { class: `sheet ${className}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': title, tabindex: '-1' },
      h('div', { class: 'sheet-grab', 'aria-hidden': 'true' }, h('span')),
      h('header', { class: 'sheet-head' }, this.titleEl, this.closeBtn),
      this.body);
    this.backdrop = h('div', { class: 'sheet-backdrop' });
    this.root = h('div', { class: 'sheet-layer' }, this.backdrop, this.panel);
    this.isOpen = false;

    this.closeBtn.addEventListener('click', () => this.close());
    this.backdrop.addEventListener('click', () => { if (this.dismissible) this.close(); });
    this._onKey = (e) => { if (e.key === 'Escape' && this.dismissible) this.close(); };
    this._bindSwipe();
  }

  setTitle(t) { this.titleEl.textContent = t; this.panel.setAttribute('aria-label', t); }
  setDismissible(d) { this.dismissible = d; this.closeBtn.hidden = !d; }

  open() {
    if (this.isOpen) return this;
    this.isOpen = true;
    this._prevFocus = document.activeElement;
    document.body.append(this.root);
    this.root.style.zIndex = String(100 + (sheetStack++));
    // next frame → transition in
    requestAnimationFrame(() => requestAnimationFrame(() => this.root.classList.add('is-open')));
    document.addEventListener('keydown', this._onKey);
    // iOS: keep the sheet above the on-screen keyboard (fixed layers don't move with it)
    const vv = window.visualViewport;
    if (vv) {
      this._onVV = () => {
        const kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
        this.panel.style.bottom = kb > 40 ? `${kb}px` : '';
      };
      vv.addEventListener('resize', this._onVV);
      vv.addEventListener('scroll', this._onVV);
    }
    setTimeout(() => { try { this.panel.focus({ preventScroll: true }); } catch { /* ignore */ } }, 50);
    return this;
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    sheetStack = Math.max(0, sheetStack - 1);
    document.removeEventListener('keydown', this._onKey);
    if (this._onVV && window.visualViewport) {
      window.visualViewport.removeEventListener('resize', this._onVV);
      window.visualViewport.removeEventListener('scroll', this._onVV);
    }
    this.root.classList.remove('is-open');
    this.panel.style.transform = '';
    const done = () => { this.root.remove(); };
    if (prefersReducedMotion()) done(); else setTimeout(done, 280);
    try { this._prevFocus?.focus?.({ preventScroll: true }); } catch { /* ignore */ }
    this.onClose?.();
  }

  _bindSwipe() {
    let d = null;
    const p = this.panel;
    p.addEventListener('pointerdown', (e) => {
      if (!this.dismissible || e.button > 0) return;
      const onHandle = e.target.closest('.sheet-grab, .sheet-head');
      const atTop = this.body.scrollTop <= 0;
      if (!onHandle && !(atTop && e.pointerType === 'touch')) return;
      if (e.target.closest('button, input, select, a, .slider-track, .chips')) return;
      d = { id: e.pointerId, y0: e.clientY, t0: performance.now(), dy: 0, onHandle, engaged: false };
    });
    p.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id) return;
      d.dy = e.clientY - d.y0;
      if (!d.engaged) {
        if (d.dy > 8) {
          d.engaged = true;
          try { p.setPointerCapture(e.pointerId); } catch { /* ignore */ }
          p.classList.add('is-dragging');
        } else return;
      }
      p.style.transform = `translateY(${Math.max(0, d.dy)}px)`;
    });
    const end = (e) => {
      if (!d || e.pointerId !== d.id) return;
      const { dy, t0, engaged } = d;
      d = null;
      p.classList.remove('is-dragging');
      if (!engaged) return;
      const v = dy / Math.max(1, performance.now() - t0);
      if (dy > p.offsetHeight * 0.3 || (dy > 40 && v > 0.5)) this.close();
      else p.style.transform = '';
    };
    p.addEventListener('pointerup', end);
    p.addEventListener('pointercancel', end);
  }
}

/* ----------------------------------------------------------------- toast */

let toastHost = null;

/** toast(message, { action, onAction, duration }) → { dismiss } */
export function toast(message, { action = null, onAction = null, duration = 3200, tone = '' } = {}) {
  if (!toastHost) {
    toastHost = h('div', { class: 'toasts', 'aria-live': 'polite', role: 'status' });
    document.body.append(toastHost);
  }
  const t = h('div', { class: `toast ${tone ? 'toast-' + tone : ''}` }, h('span', { class: 'toast-msg', text: message }));
  let timer = 0;
  const dismiss = () => {
    clearTimeout(timer);
    t.classList.remove('is-in');
    setTimeout(() => t.remove(), prefersReducedMotion() ? 0 : 250);
  };
  if (action) {
    const b = h('button', { class: 'toast-action', type: 'button', text: action });
    b.addEventListener('click', () => { dismiss(); onAction?.(); });
    t.append(b);
  }
  toastHost.append(t);
  // keep at most 3
  while (toastHost.children.length > 3) toastHost.firstChild.remove();
  requestAnimationFrame(() => t.classList.add('is-in'));
  if (duration > 0) timer = setTimeout(dismiss, duration);
  return { dismiss };
}

/* ------------------------------------------------------------ misc utils */

/** Run `work(deadline)` chunks in idle time (falls back to setTimeout). Returns cancel fn. */
export function idleLoop(step) {
  let cancelled = false;
  const ric = window.requestIdleCallback
    ? (cb) => window.requestIdleCallback(cb, { timeout: 120 })
    : (cb) => setTimeout(() => cb({ timeRemaining: () => 8, didTimeout: false }), 16);
  const run = (dl) => {
    if (cancelled) return;
    let more = true;
    const t0 = performance.now();
    do { more = step(); } while (more && !cancelled && (dl.timeRemaining() > 2 || performance.now() - t0 < 6));
    if (more && !cancelled) ric(run);
  };
  ric(run);
  return () => { cancelled = true; };
}

export function debounce(fn, ms) {
  let t = 0;
  const d = (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
  d.flush = (...a) => { clearTimeout(t); fn(...a); };
  d.cancel = () => clearTimeout(t);
  return d;
}
