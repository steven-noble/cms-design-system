import { cx, esc } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

// Accessible names contain the visible text (WCAG 2.5.3 Label in Name).
const TOOLS = [['bold', '<b>B</b>', 'Bold'], ['italic', '<i>I</i>', 'Italic'], null, ['h2', 'H2', 'H2 heading'], ['h3', 'H3', 'H3 subheading'], null, ['ul', '•', 'Bulleted list'], ['ol', '1.', '1. Numbered list'], ['quote', '“', 'Quote'], null, ['link', icon('link'), 'Link']];

/** Rich-text editor shell (.rte). Content is editable in the story. */
/** `label` names the editor when it isn’t inside a Field (Field links its own label). */
export const RichTextEditor = ({ html = '', large = false, placeholder = 'Start writing…', label } = {}) =>
  `<div class="${cx('rte', large && 'lg')}"><div class="rte-bar" role="toolbar">${TOOLS.map((t) => (t ? `<button type="button" title="${t[2]}" aria-label="${t[2]}">${t[1]}</button>` : '<span class="sep"></span>')).join('')}</div><div class="rte-body prose" contenteditable="true" role="textbox" aria-multiline="true"${label ? ` aria-label="${esc(label)}"` : ''} data-ph="${esc(placeholder)}">${html}</div></div>`;
