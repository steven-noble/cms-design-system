import { Topbar } from './Topbar.js';

export default { title: 'Layout/Topbar', tags: ['autodocs'], render: Topbar, parameters: { layout: 'fullscreen' } };

export const Default = {};
export const Deep = { args: { crumbs: ['Content', 'Pages', 'About us', 'History'] } };
export const Root = { args: { crumbs: ['Dashboard'] } };
