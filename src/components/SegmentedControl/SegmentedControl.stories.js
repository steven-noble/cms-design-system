import { SegmentedControl } from './SegmentedControl.js';

export default { title: 'Components/Segmented Control', tags: ['autodocs'], render: SegmentedControl };

export const TextOnly = { args: { value: 'Edit', items: [{ label: 'Edit' }, { label: 'Preview' }, { label: 'History' }] } };
export const WithIcons = { args: { value: 'Desktop', items: [{ label: 'Desktop', icon: 'monitor' }, { label: 'Mobile', icon: 'phone' }] } };
export const WithCounts = { args: { value: 'Reply', items: [{ label: 'Reply', icon: 'reply' }, { label: 'Note', icon: 'pencil', count: 2 }] } };
