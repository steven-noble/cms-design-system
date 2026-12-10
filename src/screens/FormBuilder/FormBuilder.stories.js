import { BuilderList, BuilderField, FieldPalette, FormPreview, PublicForm, FormAnswers } from './FormBuilder.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Field, Fields } from '../../components/Field/Field.js';
import { Input } from '../../components/Input/Input.js';
import { Tabs } from '../../components/Tabs/Tabs.js';
import { Button } from '../../components/Button/Button.js';

const builder = [
  { label: 'About you', heading: true },
  { label: 'Full name', type: 'Short text', iconName: 'text', required: true },
  { label: 'Email', type: 'Email', iconName: 'mail', required: true },
  { label: 'Phone', type: 'Phone', iconName: 'phone', open: true, body: Fields([Field({ label: 'Question', control: Input({ value: 'Phone' }) }), Field({ label: 'Help text', control: Input({ value: 'Only used if we need to check something quickly.' }) }), Field({ label: '', control: '<label class="radio fb-req"><input type="checkbox"> Required</label>' })]) },
  { label: 'Your space', heading: true },
  { label: 'Type of space', type: 'Dropdown · 6 options', iconName: 'list', required: true },
];
const form = {
  submit: 'Send application',
  fields: [
    { heading: 'About you' },
    { label: 'Full name', required: true },
    { label: 'Email', type: 'email', required: true },
    { label: 'Phone', type: 'tel', help: 'Only used if we need to check something quickly.' },
    { heading: 'Your space' },
    { label: 'Type of space', type: 'select', required: true, options: ['Meeting room', 'Studio', 'Hall'] },
    { label: 'Do you own the space?', type: 'radio', required: true, options: ['Yes', 'No, I rent it', 'I manage it for someone else'] },
    { label: 'Photos', type: 'file', help: 'At least 3. Daylight works best.' },
    { label: 'Tell guests about the space', type: 'textarea', required: true },
    { label: 'I agree to the host terms and confirm I’m allowed to hire out this space', type: 'consent', required: true },
  ],
};

export default { title: 'Screens/Form Builder', tags: ['autodocs'] };

export const Builder = {
  render: () => `${PageHeader({ title: 'Host application', actions: Button({ label: 'Share', iconLeft: 'link' }) + Button({ label: 'Save', variant: 'primary' }) }).replace('</h1>', '</h1><a class="sub fb-subs" href="#">20 submissions</a>')}
    ${Tabs({ value: 'Fields', items: [{ label: 'Fields' }, { label: 'After sending' }, { label: 'Share' }] })}
    <div class="fb-wrap"><div class="fb-main">${BuilderList({ fields: builder })}${FieldPalette()}</div><aside class="fb-pv-col">${FormPreview(form)}</aside></div>`,
};
export const FieldRow = { render: (a) => `<ol class="fb-list">${BuilderField(a)}</ol>`, args: builder[1], decorators: [(s) => `<div style="max-width:620px">${s()}</div>`] };
export const Palette = { render: FieldPalette, decorators: [(s) => `<div style="max-width:620px">${s()}</div>`] };
export const Public = { render: (a) => `<div class="card pad">${PublicForm(a)}</div>`, args: form, decorators: [(s) => `<div style="max-width:420px">${s()}</div>`] };
export const Answers = {
  render: FormAnswers,
  args: { rows: [{ heading: 'About you' }, ['Full name', 'Finn Lopez'], ['Email', 'finn.lopez@theoldchapel.co.uk'], { heading: 'Your space' }, ['Venue name', 'The Old Chapel'], ['Do you own the space?', 'Yes']], files: ['front.jpg', 'hall.jpg', 'kitchen.jpg'] },
  decorators: [(s) => `<div style="max-width:620px">${s()}</div>`],
};
