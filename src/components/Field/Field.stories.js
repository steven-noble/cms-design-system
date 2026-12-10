import { Field, Fields } from './Field.js';
import { Input, Select, Textarea } from '../Input/Input.js';

export default {
  title: 'Components/Field',
  tags: ['autodocs'],
  render: (a) => `<div class="fields" style="max-width:520px">${Field(a)}</div>`,
  args: { label: 'Email', required: true, help: 'We’ll send login links here.' },
};

export const Default = {};
export const Invalid = { args: { error: 'Enter a valid email address', control: Input({ value: 'steven@' }) } };
export const WithCounter = { args: { label: 'Meta description', help: undefined, required: false, counter: { text: '172 / 160', over: true }, control: Textarea({ value: 'A slightly too long description…', rows: 3 }) } };

export const FormGrid = {
  render: () => `<div class="card pad" style="max-width:640px">${Fields([
    Field({ label: 'First name', half: true, required: true }),
    Field({ label: 'Last name', half: true, required: true }),
    Field({ label: 'Role', control: Select({ options: ['Owner', 'Admin', 'Editor', 'Viewer'] }) }),
    Field({ label: 'Bio', control: Textarea({ rows: 3 }), help: 'Shown on the team page.' }),
  ])}</div>`,
};
