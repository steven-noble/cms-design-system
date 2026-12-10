const GROUPS = {
  Surfaces: ['bg', 'surface', 'surface-2', 'hover', 'border', 'border-strong'],
  Text: ['text', 'text-2', 'muted'],
  'Icons & decoration': ['faint'],
  Accent: ['accent', 'accent-fg', 'ring', 'danger'],
  Status: ['green-bg', 'green-fg', 'amber-bg', 'amber-fg', 'red-bg', 'red-fg', 'blue-bg', 'blue-fg', 'grey-bg', 'grey-fg'],
};

const swatch = (t) => `<div style="display:grid;gap:6px">
  <div style="height:56px;border-radius:8px;border:1px solid var(--border);background:var(--${t})"></div>
  <div class="mono">--${t}</div>
  <div class="sub" data-token="${t}"></div>
</div>`;

export default { title: 'Foundations/Colours', parameters: { docs: { description: { component: 'Theme tokens from `src/styles/sections/00-tokens.css`. Switch the Theme toolbar to compare light and dark.' } } } };

export const Tokens = {
  render: () => {
    const el = document.createElement('div');
    el.innerHTML = Object.entries(GROUPS)
      .map(([g, ts]) => `<h3 style="margin:24px 0 10px;font-size:14px">${g}</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px">${ts.map(swatch).join('')}</div>`)
      .join('');
    requestAnimationFrame(() => el.querySelectorAll('[data-token]').forEach((n) => (n.textContent = getComputedStyle(document.documentElement).getPropertyValue(`--${n.dataset.token}`).trim())));
    return el;
  },
};
