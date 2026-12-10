import { Input, Textarea, Select, InputAffix, SearchInput } from './Input.js';

export default { title: 'Components/Input', tags: ['autodocs'], decorators: [(s) => `<div style="max-width:360px">${s()}</div>`] };

export const Text = { render: Input, args: { placeholder: 'Page title', label: 'Page title' } };
export const Large = { render: Input, args: { size: 'lg', value: 'About us', label: 'Page title' } };
export const TextArea = { render: Textarea, args: { placeholder: 'Write a short description…', rows: 4, label: 'Description' } };
export const SelectBox = { name: 'Select', render: Select, args: { options: ['Draft', 'Published', 'Archived'], value: 'Published', label: 'Status' } };
export const SelectSmall = { render: Select, args: { options: ['10', '25', '50'], small: true, label: 'Rows per page' } };
export const Affix = { render: InputAffix, args: { prefix: '£', placeholder: '0.00', label: 'Price' } };
export const Search = { render: SearchInput, args: { placeholder: 'Search users…' } };
