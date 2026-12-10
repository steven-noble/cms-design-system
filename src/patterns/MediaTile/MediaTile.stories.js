import { MediaTile, MediaGrid, MediaField } from './MediaTile.js';

export default { title: 'Patterns/Media', tags: ['autodocs'] };

export const Tile = { render: MediaTile, args: { name: 'meeting-room.jpg' }, decorators: [(s) => `<div style="width:200px">${s()}</div>`] };
export const MissingAlt = { render: MediaTile, args: { name: 'hero.png', warn: 'No alt text' }, decorators: [(s) => `<div style="width:200px">${s()}</div>`] };
export const Grid = { render: MediaGrid, args: { items: ['loft', 'studio', 'hall', 'garden', 'kitchen', 'desk'].map((n) => ({ name: `${n}.jpg` })) } };
export const FieldFilled = { render: MediaField, args: { name: 'hero.jpg', meta: '2400×1350 · 410 KB' }, decorators: [(s) => `<div style="max-width:420px">${s()}</div>`] };
export const FieldEmpty = { render: MediaField, args: {}, decorators: [(s) => `<div style="max-width:420px">${s()}</div>`] };
