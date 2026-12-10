import { Switch } from './Switch.js';

export default { title: 'Components/Switch', tags: ['autodocs'], render: Switch, args: { checked: false, partial: false, disabled: false } };

export const Off = {};
export const On = { args: { checked: true } };
export const Partial = { args: { checked: true, partial: true } };
export const Disabled = { args: { checked: true, disabled: true } };
