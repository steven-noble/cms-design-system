import { esc, cx, placeholderImg, uid } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

const sBtn = (label, kind = '') => (label ? `<span class="${cx('s-btn', kind)}">${esc(label)}</span>` : '');
const sHead = (h, intro) => (h || intro ? `<div class="s-head">${h ? `<h2>${esc(h)}</h2>` : ''}${intro ? `<p>${esc(intro)}</p>` : ''}</div>` : '');
const img = (src, alt = '') => (src ? `<img src="${esc(src)}" alt="${esc(alt)}">` : `<div class="s-ph">${icon('image')}</div>`);

/**
 * Public-site blocks rendered inside the live preview (.site). Each mirrors a page-builder block type.
 * They use the site’s own fixed light palette (--s-*), not the admin theme.
 */
export const SiteBlock = (b = {}) => {
  switch (b.type) {
    case 'hero':
      return `<section class="${cx('s-hero', b.align === 'Left' && 'left')}"><div class="s-wrap s-hero-in"><div>${b.eyebrow ? `<p class="s-eyebrow">${esc(b.eyebrow)}</p>` : ''}<h1>${esc(b.heading || 'Your heading here')}</h1>${b.subheading ? `<p class="s-lead">${esc(b.subheading)}</p>` : ''}<div class="s-btns">${sBtn(b.primaryLabel, 'primary')}${sBtn(b.secondaryLabel)}</div></div>${b.align === 'Left' ? `<div class="s-figure">${img(b.image)}</div>` : ''}</div></section>`;
    case 'richText':
      return `<section class="s-sec"><div class="s-wrap s-narrow prose">${b.body || '<p class="s-muted">Empty text block</p>'}</div></section>`;
    case 'features':
      return `<section class="s-sec"><div class="s-wrap">${sHead(b.heading, b.intro)}<div class="s-grid c${b.columns ?? 3}">${(b.items ?? []).map((it) => `<div class="s-card"><h3>${esc(it.title)}</h3>${it.body ? `<p>${esc(it.body)}</p>` : ''}</div>`).join('')}</div></div></section>`;
    case 'stats':
      return `<section class="s-stats-sec"><div class="s-wrap"><div class="s-stats">${(b.items ?? []).map((it) => `<div class="s-stat"><b>${esc(it.value)}</b><span>${esc(it.label)}</span></div>`).join('')}</div></div></section>`;
    case 'image': {
      const full = b.width === 'Full width';
      return `<section class="${cx('s-sec', full && 's-full')}"><figure class="${cx('s-figure', !full && 's-wrap')}">${img(b.src, b.alt)}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure></section>`;
    }
    case 'testimonial':
      return `<section class="s-sec"><div class="s-wrap"><blockquote class="s-quote"><p>“${esc(b.quote)}”</p>${b.name ? `<footer><strong>${esc(b.name)}</strong>${b.role ? ` · ${esc(b.role)}` : ''}</footer>` : ''}</blockquote></div></section>`;
    case 'faq':
      return `<section class="s-sec"><div class="s-wrap">${sHead(b.heading)}<div class="s-faq">${(b.items ?? []).map((it) => `<details><summary>${esc(it.q)}</summary><p>${esc(it.a)}</p></details>`).join('')}</div></div></section>`;
    case 'cta':
      return `<section class="s-sec"><div class="s-wrap"><div class="${cx('s-cta', b.style === 'Inverted' && 'inv')}"><h2>${esc(b.heading)}</h2>${b.body ? `<p>${esc(b.body)}</p>` : ''}${sBtn(b.buttonLabel, 'primary')}</div></div></section>`;
    default:
      return '';
  }
};

/** Site header and footer, driven by site settings. */
export const SiteHeader = ({ siteName = 'Site name', nav = [], cta = 'Get started', banner } = {}) =>
  `${banner ? `<div class="s-banner">${esc(banner)}</div>` : ''}<header class="s-nav-wrap"><div class="s-wrap s-nav"><span class="s-logo"><i></i>${esc(siteName)}</span><nav class="s-links">${nav.map((n) => `<span>${esc(n)}</span>`).join('')}</nav>${sBtn(cta, 'sm')}</div></header>`;
export const SiteFooter = ({ text = '© 2026 Site name', links = ['Privacy', 'Terms'] } = {}) =>
  `<footer class="s-foot"><div class="s-wrap"><span>${esc(text)}</span><span class="s-foot-links">${links.map((l) => `<span>${esc(l)}</span>`).join('')}</span></div></footer>`;

/** Browser chrome around the preview (.browser). `mobile` narrows it to 390px. */
export const BrowserFrame = ({ url = 'example.com', mobile = false, body = '' } = {}) =>
  `<div class="${cx('browser', mobile && 'mobile')}"><div class="browser-top"><span class="dots"><i></i><i></i><i></i></span><span class="url">${esc(url)}</span></div><div class="site">${body}</div></div>`;

/** Repeater rows (.arr / .arr-row), e.g. navigation links. rows: [label, link] */
export const Repeater = ({ rows = [], addLabel = 'Add link' } = {}) =>
  `<div class="arr">${rows.map(([l, h], i) => { const id = uid('nv'); return `<div class="arr-row"><span class="arr-no" aria-hidden="true">${i + 1}</span><div class="fields"><div class="field half"><label for="${id}-l">Label</label><input class="input" id="${id}-l" value="${esc(l)}"></div><div class="field half"><label for="${id}-h">Link</label><input class="input" id="${id}-h" value="${esc(h)}" placeholder="/path"></div></div><div class="arr-btns">${i ? `<button class="btn btn-ghost btn-sm icon-btn" aria-label="Move ${esc(l)} up">${icon('arrow-up')}</button>` : ''}<button class="btn btn-ghost btn-sm icon-btn" aria-label="Remove ${esc(l)}">${icon('x')}</button></div></div>`; }).join('')}<button class="btn btn-sm">${icon('plus')}${esc(addLabel)}</button></div>`;

/** Sticky section index (.toc). */
export const SectionIndex = ({ sections = [] } = {}) => `<div class="card pad"><div class="aside-h">Sections</div><nav class="toc">${sections.map((s) => `<a href="#">${esc(s)}</a>`).join('')}</nav></div>`;

export const demoImage = (seed) => placeholderImg(seed, 1600, 900);
