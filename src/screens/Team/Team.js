import { esc } from '../../lib/html.js';
import { Level } from '../../components/Badge/Badge.js';

export const LEVELS = ['None', 'View', 'Edit', 'Full'];

/** Role summary card (.role-card). */
export const RoleCard = ({ name = 'Editor', members = 2, desc = '' } = {}) =>
  `<div class="card role-card"><div class="role-top"><b>${esc(name)}</b><span class="sub">${members} member${members === 1 ? '' : 's'}</span></div><p class="sub">${esc(desc)}</p><button class="btn btn-sm">Edit permissions</button></div>`;

/** Roles × areas permission matrix (table.perm). Editable cells render as tinted selects. */
export const PermissionMatrix = ({ roles = [], areas = [], editable = true } = {}) =>
  `<div class="card"><div class="table-wrap"><table class="perm"><thead><tr><th>Area</th>${roles.map((r) => `<th>${esc(r)}</th>`).join('')}</tr></thead><tbody>${areas
    .map((a) => `<tr><td class="strong">${esc(a.area)}</td>${a.levels.map((l, i) => `<td>${editable && i > 0 ? `<select class="input select sm lvl-sel lvl-${l}" aria-label="${esc(roles[i])} on ${esc(a.area)}">${LEVELS.map((x) => `<option${x === l ? ' selected' : ''}>${x}</option>`).join('')}</select>` : Level({ level: l })}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div></div>`;
