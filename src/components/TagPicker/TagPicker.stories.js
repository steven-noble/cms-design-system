import { TagPicker } from './TagPicker.js';

export default { title: 'Components/Tag Picker', tags: ['autodocs'], render: TagPicker, decorators: [(s) => `<div style="max-width:420px;min-height:200px">${s()}</div>`] };

export const Default = { args: { tags: ['Meeting rooms', 'Central London'] } };
export const Empty = { args: { tags: [] } };
export const WithSuggestions = { args: { tags: ['Meeting rooms'], suggestions: [{ label: 'Event spaces', sub: '24 uses' }, { label: 'Studios', sub: '9 uses' }, { label: 'Create “Ev”', sub: 'New' }] } };
