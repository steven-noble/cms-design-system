import { ICONS, icon } from '../lib/icons.js';

export default { title: 'Foundations/Icons', parameters: { docs: { description: { component: 'Use `icon(name)` from `src/lib/icons.js`.' } } } };

export const All = {
  render: () => `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px">${Object.keys(ICONS)
    .map((n) => `<div class="card" style="display:grid;place-items:center;gap:8px;padding:16px 8px;color:var(--text-2)">${icon(n).replace('class="i"', 'class="i" style="width:22px;height:22px"')}<span class="sub mono" style="font-size:11px">${n}</span></div>`)
    .join('')}</div>`,
};
