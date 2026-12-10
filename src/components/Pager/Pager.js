import { icon } from '../../lib/icons.js';
import { Select } from '../Input/Input.js';

/** Table footer with result count and pager (.tfoot / .pager). */
export const Pager = ({ from = 1, to = 25, total = 248, page = 1, pages = 10, perPage = '25' } = {}) =>
  `<div class="tfoot"><span>${from}–${to} of ${total}</span><div class="pager"><label>Rows ${Select({ options: ['10', '25', '50', '100'], value: perPage, small: true })}</label><button class="btn btn-sm icon-btn" aria-label="Previous"${page <= 1 ? ' disabled' : ''}>${icon('chevron-left')}</button><span class="page-no">${page} / ${pages}</span><button class="btn btn-sm icon-btn" aria-label="Next"${page >= pages ? ' disabled' : ''}>${icon('chevron-right')}</button></div></div>`;
