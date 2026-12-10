import { esc, placeholderImg } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

const placeholder = (seed) => placeholderImg(seed);

export const MediaTile = ({ name = 'office-01.jpg', meta = '1600×1200 · 240 KB', src, warn } = {}) =>
  `<button class="mtile"><span class="mthumb"><img src="${esc(src ?? placeholder(name))}" alt=""></span><span class="mname">${esc(name)}</span><span class="sub">${warn ? `<span class="warn">${esc(warn)}</span>` : esc(meta)}</span></button>`;

export const MediaGrid = ({ items = [] } = {}) => `<div class="card"><div class="mgrid">${items.map(MediaTile).join('')}</div></div>`;

/** Single media field (.mfield) — filled or empty. */
export const MediaField = ({ name, meta = '' } = {}) =>
  name
    ? `<div class="mfield"><img src="${placeholder(name)}" alt=""><div class="mfield-meta"><div class="strong">${esc(name)}</div><div class="sub">${esc(meta)}</div></div><button class="btn btn-sm">Replace</button><button class="btn btn-ghost btn-sm icon-btn" aria-label="Remove">${icon('x')}</button></div>`
    : `<button class="mfield-empty">${icon('image')}Choose an image</button>`;
