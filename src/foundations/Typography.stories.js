export default { title: 'Foundations/Typography' };

const row = (name, html) => `<div style="display:grid;grid-template-columns:180px 1fr;gap:16px;align-items:baseline;padding:14px 0;border-bottom:1px solid var(--border)"><span class="sub mono">${name}</span><div>${html}</div></div>`;

export const Scale = {
  render: () => `<div style="max-width:820px">
    ${row('.ph h1 · 26/600', '<div class="ph" style="margin:0"><h1>Page title</h1></div>')}
    ${row('.dhead h1 · 24/600', '<div class="dhead" style="margin:0"><h1>Record title</h1></div>')}
    ${row('.stat .value · 28/600', '<div class="stat" style="padding:0"><div class="value" style="margin:0">£12,480</div></div>')}
    ${row('.card-h h2 · 14.5/600', '<div class="card-h" style="padding:0;border:0"><h2>Card heading</h2></div>')}
    ${row('body · 14/400', 'The quick brown fox jumps over the lazy dog.')}
    ${row('.strong · 14/500', '<span class="strong">Emphasised label</span>')}
    ${row('.sub · 12.5', '<span class="sub">Secondary, muted text</span>')}
    ${row('.aside-h · 11 caps', '<span class="aside-h">Section label</span>')}
    ${row('.mono · 12.5', '<span class="mono">/about-us · req_8f2a</span>')}
  </div>`,
};
