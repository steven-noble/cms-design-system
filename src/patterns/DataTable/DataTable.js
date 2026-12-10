import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Badge } from '../../components/Badge/Badge.js';
import { Person } from '../../components/Avatar/Avatar.js';
import { SearchInput, Select } from '../../components/Input/Input.js';
import { Button } from '../../components/Button/Button.js';
import { Pager } from '../../components/Pager/Pager.js';
import { EmptyState } from '../../components/EmptyState/EmptyState.js';

const renderCell = (col, row) => {
  const v = row[col.key];
  switch (col.type) {
    case 'person': return Person({ name: v, sub: row.email });
    case 'badge': return Badge({ label: v, tone: row.tone ?? 'grey' });
    case 'mono': return `<span class="mono">${esc(v)}</span>`;
    default: return esc(v);
  }
};

/**
 * Data table with toolbar, optional bulk bar, sortable headers, row actions and footer.
 * columns: { key, label, type?: 'person'|'badge'|'mono'|'num', sortable? }
 */
export const DataTable = ({ columns = [], rows = [], selectable = true, selected = [], sortKey, sortDir = 'asc', toolbar = true, footer = true, emptyTitle = 'No results' } = {}) => `
<section class="card">
  ${toolbar ? `<div class="toolbar">${SearchInput({ placeholder: 'Search…' })}${Select({ options: ['All statuses', 'Active', 'Invited', 'Banned'], label: 'Filter by status' })}<span class="spacer"></span>${Button({ label: 'Columns', iconLeft: 'columns' })}</div>` : ''}
  ${selected.length ? `<div class="bulk"><strong>${selected.length} selected</strong>${Button({ size: 'sm', label: 'Export', iconLeft: 'download' })}${Button({ size: 'sm', label: 'Archive', iconLeft: 'archive' })}${Button({ size: 'sm', label: 'Delete', iconLeft: 'trash', variant: 'danger' })}</div>` : ''}
  <div class="table-wrap"><table>
    <thead><tr>${selectable ? '<th class="chk"><input type="checkbox" aria-label="Select all"></th>' : ''}${columns
      .map((c) => `<th class="${cx(c.sortable && 'sortable', c.key === sortKey && 'sorted', c.type === 'num' && 'num')}">${esc(c.label)}${c.sortable ? `<span class="sort-ic">${icon(c.key === sortKey && sortDir === 'desc' ? 'chevron-down' : c.key === sortKey ? 'chevron-up' : 'chevrons')}</span>` : ''}</th>`)
      .join('')}<th class="act"></th></tr></thead>
    <tbody>${rows.length ? rows.map((r, i) => `<tr data-href="#" class="${selected.includes(i) ? 'selected' : ''}">${selectable ? `<td class="chk"><input type="checkbox" aria-label="Select ${esc(String(r[columns[0]?.key] ?? 'row'))}"${selected.includes(i) ? ' checked' : ''}></td>` : ''}${columns.map((c) => `<td class="${c.type === 'num' ? 'num' : ''}">${renderCell(c, r)}</td>`).join('')}<td class="act">${Button({ variant: 'ghost', size: 'sm', iconOnly: true, iconLeft: 'more', label: `Actions for ${r[columns[0]?.key] ?? 'row'}` })}</td></tr>`).join('')
      : `<tr><td colspan="${columns.length + 2}">${EmptyState({ title: emptyTitle, body: 'Try a different search or clear your filters.' })}</td></tr>`}</tbody>
  </table></div>
  ${footer && rows.length ? Pager({ to: rows.length, total: rows.length, pages: 1 }) : ''}
</section>`;
