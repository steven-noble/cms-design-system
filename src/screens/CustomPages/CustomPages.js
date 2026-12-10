import { esc, cx, uid } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

const TYPES = [['text', 'Short text'], ['long', 'Long text'], ['yesno', 'Yes / no'], ['choice', 'Choice'], ['number', 'Number'], ['photo', 'Photo']];

/** One question row in the checklist builder (.cu-f). */
export const ChecklistQuestion = ({ n = 1, question = '', type = 'text', required = false, options, id = uid('cq') } = {}) =>
  `<li class="cu-f"><div class="cu-f-row"><span class="cu-n">${n}</span><input class="input" value="${esc(question)}" placeholder="Question" aria-label="Question ${n}"><select class="input select" aria-label="Type of question ${n}">${TYPES.map(([v, l]) => `<option value="${v}"${v === type ? ' selected' : ''}>${l}</option>`).join('')}</select><label class="cu-chk"><input type="checkbox"${required ? ' checked' : ''}>Required</label><span class="cu-btns"><button type="button" class="btn btn-ghost btn-sm icon-btn" aria-expanded="${!!options}" aria-label="More settings">${icon('more')}</button><button type="button" class="btn btn-ghost btn-sm icon-btn" aria-label="Remove question">${icon('x')}</button></span></div>${
    options ? `<div class="cu-f-more"><div class="field"><label for="${id}">Options, one per line</label><textarea class="input" id="${id}" rows="3">${esc(options.join('\n'))}</textarea></div></div>` : ''
  }</li>`;

/** Collapsible section of questions (.cu-sec). */
export const ChecklistSection = ({ name = 'Access', open = true, repeat = false, questions = [], id = uid('cs') } = {}) =>
  `<div class="${cx('cu-sec', open && 'open')}"><div class="cu-sec-h"><button type="button" class="cu-tg" aria-expanded="${open}">${icon('chevron-right')}<span class="strong">${esc(name)}</span><span class="sub">${questions.length} fields</span></button><span class="cu-btns"><button type="button" class="btn btn-ghost btn-sm icon-btn" aria-label="Remove section">${icon('trash')}</button></span></div>${
    open ? `<div class="cu-sec-b"><div class="fields"><div class="field half"><label for="${id}">Section name</label><input class="input" id="${id}" value="${esc(name)}"></div><div class="field half"><label class="cu-chk"><input type="checkbox"${repeat ? ' checked' : ''}>Repeat for each item</label><p class="help">For example, one set of answers per room.</p></div></div><ol class="cu-fields">${questions.map((q, i) => ChecklistQuestion({ ...q, n: i + 1 })).join('')}</ol></div>` : ''
  }</div>`;

/** Builder card with Build / Preview / JSON tabs (.cu-card). */
export const ChecklistBuilder = ({ sections = [], tab = 'Build' } = {}) =>
  `<section class="card cu-card"><div class="card-h"><div class="tabs hl-tabs cu-tabs" role="tablist">${['Build', 'Preview', 'JSON'].map((t) => `<button role="tab" aria-selected="${t === tab}">${t}</button>`).join('')}</div><span class="sub">${sections.length} sections · ${sections.reduce((a, s) => a + s.questions.length, 0)} fields</span></div><div class="cu-out">${sections.map(ChecklistSection).join('')}<button type="button" class="btn cu-add-sec">${icon('plus')}Add section</button></div></section>`;

/** Version list (.cu-vers). */
export const VersionSwitcher = ({ versions = [] } = {}) =>
  `<ul class="cu-vers">${versions.map((v) => `<li class="${v.active ? 'on' : ''}"><a href="#">${esc(v.label)}</a>${v.active ? '<span class="badge dot tone-green">Active</span>' : ''}<span class="sub">${esc(v.uses)} uses</span></li>`).join('')}</ul>`;

/** Info note (.sec-alert.hl-note). */
export const InfoNote = ({ title, body } = {}) => `<div class="sec-alert hl-note cu-note">${icon('help')}<div><b>${esc(title)}</b><span>${esc(body)}</span></div></div>`;

/** Admin tool actions (.tl-acts / .tl-act) and job error (.tl-err). */
export const ToolActions = ({ actions = [] } = {}) =>
  `<div class="tl-acts">${actions.map((a) => `<div class="tl-act"><div>${icon(a.icon)}<div><b>${esc(a.title)}</b><p class="sub">${esc(a.body)}</p></div></div><button class="btn btn-sm">${esc(a.button)}</button></div>`).join('')}</div>`;
export const JobError = ({ text = 'Timed out after 30 s. 4,120 rows left to delete.' } = {}) => `<div class="tl-err">${icon('alert')}${esc(text)}</div>`;

/** Pattern explainer card (.pt-card) with a code sample (.an-code). */
export const PatternCard = ({ n = 1, title = 'Content type', body = '', forWhat = '', code = '', link = 'See the example' } = {}) =>
  `<section class="card pt-card"><div class="pt-h"><span class="pt-n">${n}</span><h2>${esc(title)}</h2></div><p>${esc(body)}</p><p class="sub"><b>For:</b> ${esc(forWhat)}</p><pre class="an-code">${esc(code)}</pre><a class="btn btn-sm" href="#">${esc(link)} ${icon('arrow')}</a></section>`;
