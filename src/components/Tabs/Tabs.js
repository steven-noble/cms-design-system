import { esc } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/** Underline tabs (.tabs). Items: { label, count?, icon? } */
export const Tabs = ({ items = [], value } = {}) =>
  `<div class="tabs" role="tablist">${items
    .map((t) => `<button role="tab" aria-selected="${t.label === value}" onclick="[...this.parentNode.children].forEach(b=>b.setAttribute('aria-selected',b===this))">${t.icon ? icon(t.icon) : ''}${esc(t.label)}${t.count != null ? `<span class="n">${t.count}</span>` : ''}</button>`)
    .join('')}</div>`;
