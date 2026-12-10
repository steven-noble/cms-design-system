import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/** Page-builder block row (.block) with drag handle, type, summary and tools. */
export const ContentBlock = ({ type = 'Hero', iconName = 'layout', summary = '', open = false, body = '' } = {}) =>
  `<div class="${cx('block', open && 'open')}"><div class="block-h"><span class="drag">${icon('grip')}</span><span class="block-ic">${icon(iconName)}</span><span class="block-type">${esc(type)}</span><span class="block-sum">${esc(summary)}</span><span class="block-tools"><button class="btn btn-ghost btn-sm icon-btn" aria-label="Move up">${icon('arrow-up')}</button><button class="btn btn-ghost btn-sm icon-btn" aria-label="Move down">${icon('arrow-down')}</button><button class="btn btn-ghost btn-sm icon-btn" aria-label="More">${icon('more')}</button><span class="chev">${icon('chevron-down')}</span></span></div>${open ? `<div class="block-b">${body}</div>` : ''}</div>`;

export const AddBlockButton = () => `<button class="btn add-block">${icon('plus')}Add block</button>`;

export const BlocksEmpty = () => `<div class="blocks-empty">${icon('layers')}<strong>No blocks yet</strong><span>Add a block to start building this page.</span></div>`;
