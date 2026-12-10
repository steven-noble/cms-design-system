import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

export const FIELD_TYPES = [
  ['text', 'Short text'], ['text', 'Long text'], ['mail', 'Email'], ['phone', 'Phone'], ['chart', 'Number'], ['calendar', 'Date'],
  ['list', 'Dropdown'], ['check', 'Choice'], ['check', 'Checkboxes'], ['upload', 'File upload'], ['shield', 'Consent'], ['layout', 'Section heading'],
];

/** One field row in the builder (.fb-item). `body` renders the open editor (.fb-edit). */
export const BuilderField = ({ label, type, iconName = 'text', required = false, heading = false, open = false, first = false, body = '' } = {}) =>
  `<li class="${cx('fb-item', heading && 'is-h', open && 'open')}"><div class="fb-row"><span class="block-ic">${icon(heading ? 'layout' : iconName)}</span><span class="fb-row-main"><b>${esc(label)}${required ? '<span class="req">*</span>' : ''}</b><span class="sub">${esc(heading ? 'Section heading' : type)}</span></span><span class="fb-row-acts"><button class="btn btn-ghost btn-sm icon-btn" aria-label="Move up"${first ? ' disabled' : ''}>${icon('arrow-up')}</button><button class="btn btn-ghost btn-sm icon-btn fb-down" aria-label="Move down">${icon('arrow-up')}</button><button class="btn btn-ghost btn-sm icon-btn" aria-label="Duplicate">${icon('copy')}</button><button class="btn btn-ghost btn-sm icon-btn" aria-label="Delete field">${icon('trash')}</button></span></div>${open ? `<div class="fb-edit">${body}</div>` : ''}</li>`;

export const BuilderList = ({ fields = [] } = {}) => `<ol class="fb-list">${fields.map((f, i) => BuilderField({ ...f, first: i === 0 })).join('')}</ol>`;

/** “Add a field” palette (.fb-palette / .fb-pal). */
export const FieldPalette = () => `<div class="card pad fb-add"><div class="aside-h">Add a field</div><div class="fb-palette">${FIELD_TYPES.map(([ic, l]) => `<button class="fb-pal">${icon(ic)}${l}</button>`).join('')}</div></div>`;

/**
 * Public form renderer (.pf-form). fields:
 *   { heading } | { label, type: 'text'|'email'|'tel'|'number'|'textarea'|'select'|'radio'|'file'|'consent', required?, help?, options? }
 */
let pfSeq = 0;
export const PublicForm = ({ fields = [], submit = 'Send' } = {}) =>
  `<form class="pf-form" novalidate>${fields.map((f) => {
    if (f.heading) return `<h3 class="pf-h">${esc(f.heading)}</h3>`;
    const id = `pf${++pfSeq}`;
    const req = f.required ? '<span class="req" aria-hidden="true">*</span>' : '';
    const help = f.help ? `<p class="help" id="${id}-h">${esc(f.help)}</p>` : '';
    const aria = `${f.help ? ` aria-describedby="${id}-h"` : ''}${f.required ? ' aria-required="true"' : ''}`;
    if (f.type === 'consent') return `<div class="pf"><label class="pf-consent"><input type="checkbox"${aria}><span>${esc(f.label)}${req}</span></label><p class="err"></p></div>`;
    if (f.type === 'radio') return `<div class="pf"><span class="pf-l" id="${id}-l">${esc(f.label)}${req}</span><div class="pf-opts" role="radiogroup" aria-labelledby="${id}-l"${aria}>${(f.options ?? []).map((o) => `<label><input type="radio" name="${id}">${esc(o)}</label>`).join('')}</div>${help}<p class="err"></p></div>`;
    let control;
    if (f.type === 'textarea') control = `<textarea class="input" id="${id}" rows="3"${aria}></textarea>`;
    else if (f.type === 'select') control = `<select class="input select" id="${id}"${aria}><option value="">Choose…</option>${(f.options ?? []).map((o) => `<option>${esc(o)}</option>`).join('')}</select>`;
    else if (f.type === 'file') control = `<label class="pf-file" for="${id}">${icon('upload')}<span>Choose files</span></label><input type="file" id="${id}" multiple hidden${aria}>`;
    else control = `<input class="input" id="${id}" type="${f.type ?? 'text'}"${aria}>`;
    return `<div class="pf"><label class="pf-l" for="${id}">${esc(f.label)}${req}</label>${control}${help}<p class="err"></p></div>`;
  }).join('')}<button type="button" class="btn btn-primary">${esc(submit)}</button></form>`;

/** Preview column (.fb-pv-card). */
export const FormPreview = (args) => `<div class="card fb-pv-card"><div class="card-h"><h2>Preview</h2><button class="btn btn-ghost btn-sm">${icon('refresh')}Reset</button></div><div class="fb-pv">${PublicForm(args)}</div></div>`;

/** Submitted answers (.fb-answers), grouped by section headings. rows: { heading } | [question, answer] */
export const FormAnswers = ({ rows = [], files = [] } = {}) =>
  `<div class="card fb-answers"><div class="card-h"><h2>Answers</h2></div><dl>${rows.map((r) => (r.heading ? `</dl><h3 class="fb-ah">${esc(r.heading)}</h3><dl>` : `<div class="fb-arow"><dt>${esc(r[0])}</dt><dd><span class="fb-ans-t">${esc(r[1])}</span></dd></div>`)).join('')}${
    files.length ? `<div class="fb-arow"><dt>Photos</dt><dd><div class="fb-files">${files.map((f) => `<a class="fb-file" href="#">${icon('image')}${esc(f)}</a>`).join('')}</div></dd></div>` : ''
  }</dl></div>`;
