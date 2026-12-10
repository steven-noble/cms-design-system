import { Tabs } from './Tabs.js';

export default { title: 'Components/Tabs', tags: ['autodocs'], render: Tabs };

export const Default = { args: { value: 'Overview', items: [{ label: 'Overview' }, { label: 'Bookings', count: 14 }, { label: 'Payments', count: 6 }, { label: 'Security' }, { label: 'History' }] } };
export const WithIcons = { args: { value: 'Content', items: [{ label: 'Content', icon: 'file' }, { label: 'SEO', icon: 'search' }, { label: 'History', icon: 'history' }] } };
