import { Stepper } from './Stepper.js';

export default { title: 'Patterns/Stepper', tags: ['autodocs'], render: Stepper };

export const InProgress = { args: { steps: [{ label: 'Requested', sub: '12 Sep', state: 'done' }, { label: 'Confirmed', sub: '13 Sep', state: 'done' }, { label: 'Paid', sub: 'Waiting', state: 'now' }, { label: 'Completed', state: 'todo' }] } };
export const WithSkipped = { args: { steps: [{ label: 'Applied', state: 'done' }, { label: 'Review', state: 'skipped' }, { label: 'Approved', state: 'now' }, { label: 'Live', state: 'todo' }] } };
