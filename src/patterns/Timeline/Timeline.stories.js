import { Timeline, Versions } from './Timeline.js';

export default { title: 'Patterns/Timeline', tags: ['autodocs'], decorators: [(s) => `<section class="card" style="max-width:560px">${s()}</section>`] };

export const History = {
  render: Timeline,
  args: {
    events: [
      { actor: 'Steven Noble', action: 'published the page', when: '2h ago' },
      { actor: 'Ada Lovelace', action: 'edited', when: 'yesterday', changes: [{ field: 'Title', from: 'About', to: 'About us' }, { field: 'Status', from: 'Draft', to: 'Review' }] },
      { actor: 'Grace Hopper', action: 'created the page', when: '3d ago' },
    ],
  },
};
export const VersionList = {
  render: Versions,
  args: { versions: [{ label: 'Version 4', meta: 'Steven Noble · 2h ago', current: true }, { label: 'Version 3', meta: 'Ada Lovelace · yesterday' }, { label: 'Version 2', meta: 'Grace Hopper · 3d ago' }] },
};
