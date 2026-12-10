import { Pager } from './Pager.js';

export default { title: 'Components/Pager', tags: ['autodocs'], render: Pager, decorators: [(s) => `<div class="card">${s()}</div>`] };

export const FirstPage = { args: {} };
export const MiddlePage = { args: { from: 101, to: 125, page: 5 } };
