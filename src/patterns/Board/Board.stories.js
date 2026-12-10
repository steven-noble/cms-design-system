import { Board, BoardCard } from './Board.js';

export default { title: 'Patterns/Board', tags: ['autodocs'], parameters: { layout: 'fullscreen' }, decorators: [(s) => `<div style="padding:24px">${s()}</div>`] };

export const Kanban = {
  render: Board,
  args: {
    columns: [
      { label: 'Requested', tone: 'blue', sub: '2 · £840', cards: [{ title: 'Studio 4 · Ada L.', amount: '£420', next: 'Reply within 4h', flag: true }, { title: 'Loft · Grace H.', amount: '£420' }] },
      { label: 'Confirmed', tone: 'amber', sub: '1 · £1,200', cards: [{ title: 'Hall · Alan T.', amount: '£1,200', badge: { label: 'Unpaid', tone: 'amber' } }] },
      { label: 'Paid', tone: 'green', sub: '0', cards: [] },
      { label: 'Closed', tone: 'grey', collapsed: true, cards: [{}, {}, {}] },
    ],
  },
};
export const Card = { render: BoardCard, args: { title: 'Studio 4 · Ada L.', amount: '£420', badge: { label: 'Unpaid', tone: 'amber' }, next: 'Due tomorrow' }, decorators: [(s) => `<div style="width:260px">${s()}</div>`] };
