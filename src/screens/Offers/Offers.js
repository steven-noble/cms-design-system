import { esc } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/** Removable scope chips (.of-chips / .of-chip). items: { icon, label } */
export const ScopeChips = ({ items = [] } = {}) =>
  `<div class="of-chips">${items.map((i) => `<span class="of-chip">${icon(i.icon ?? 'pin')}${esc(i.label)}<button type="button" aria-label="Remove ${esc(i.label)}">${icon('x')}</button></span>`).join('')}</div>`;

/** What the host will see (.of-pv). */
export const OfferPreview = ({ headline = 'List free for 3 months', terms = '£0 a month, then £15 a month. Cancel any time.', code, note } = {}) =>
  `<div class="of-pv"><span class="of-pv-tag">${icon('gift')}Offer</span><b>${esc(headline)}</b><span>${esc(terms)}</span>${code ? `<span class="mono of-pv-code">${esc(code)}</span>` : ''}</div>${note ? `<p class="sub of-pv-note">${esc(note)}</p>` : ''}`;

/** Usage numbers (.of-stats). stats: { label, value, of?, sub? } */
export const OfferStats = ({ stats = [] } = {}) =>
  `<div class="of-stats">${stats.map((s) => `<div><span class="sub">${esc(s.label)}</span><b>${esc(s.value)}${s.of ? `<small> of ${esc(s.of)}</small>` : ''}</b>${s.of ? `<div class="ff-bar"><i style="width:${Math.min(100, (parseFloat(s.value) / parseFloat(s.of)) * 100)}%"></i></div>` : ''}${s.sub ? `<small class="sub">${esc(s.sub)}</small>` : ''}</div>`).join('')}</div>`;

/** Promo code cell (.of-code-cell) and usage meter (.of-used). */
export const CodeCell = ({ code = 'BERKS3' } = {}) => `<span class="mono of-code-cell">${esc(code)}</span>`;
export const UsedMeter = ({ used = 71, limit = 100 } = {}) => `<div class="of-used"><span>${used}<span class="sub"> of ${limit}</span></span><div class="ff-bar"><i style="width:${(used / limit) * 100}%"></i></div></div>`;
