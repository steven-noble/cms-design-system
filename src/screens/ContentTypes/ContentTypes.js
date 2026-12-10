import { esc, placeholderImg } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Badge } from '../../components/Badge/Badge.js';

/** Content card for grid views (.ct-card). */
export const ContentCard = ({ title = 'Harbourside Café', sub = 'Website · 2026', featured = false, status, image = true } = {}) =>
  `<div class="ct-card"><div class="ct-cover">${image ? `<img src="${placeholderImg(title)}" alt="">` : icon('image')}${featured ? `<span class="badge tone-amber ct-feat">${icon('bolt')}Featured</span>` : ''}${status ? `<span class="ct-st">${Badge(status)}</span>` : ''}</div><div class="ct-body"><a class="strong ct-link" href="#">${esc(title)}</a><div class="sub">${esc(sub)}</div></div><button class="btn btn-ghost btn-sm icon-btn ct-more" aria-label="Actions for ${esc(title)}">${icon('more')}</button></div>`;

export const ContentGrid = ({ items = [] } = {}) => `<div class="card"><div class="ct-grid">${items.map(ContentCard).join('')}</div></div>`;

/** Filter banner when viewing one term (.ct-term). */
export const TermBanner = ({ term = 'Websites', count = 4 } = {}) => `<div class="ct-term">${icon('tag')}<span>Showing <b>${count}</b> in <b>${esc(term)}</b></span><button class="btn btn-sm">${icon('x')}Clear</button></div>`;

/** Gallery editor grid (.ct-gal / .ct-gi). */
export const Gallery = ({ items = [] } = {}) => `<div class="ct-gal">${items.map((s) => `<figure class="ct-gi"><img src="${placeholderImg(s)}" alt="" style="width:100%;height:100%;object-fit:cover"></figure>`).join('')}</div>`;
