/** Loading placeholder bar (.sk). */
export const Skeleton = ({ width = '100%', height = 12, round = false } = {}) =>
  `<span class="sk" style="width:${width};height:${height}px;${round ? 'border-radius:50%;' : ''}"></span>`;

/** Table-ish loading rows (.sk-row). */
export const SkeletonRows = ({ rows = 5 } = {}) =>
  `<div class="card">${Array.from({ length: rows }, () => `<div class="sk-row">${Skeleton({ width: '30px', height: 30, round: true })}<div class="sk-col grow">${Skeleton({ width: '40%' })}${Skeleton({ width: '25%', height: 10 })}</div>${Skeleton({ width: '70px', height: 22 })}</div>`).join('')}</div>`;
