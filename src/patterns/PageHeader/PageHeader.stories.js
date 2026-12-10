import { PageHeader } from './PageHeader.js';
import { Button } from '../../components/Button/Button.js';

export default { title: 'Patterns/Page Header', tags: ['autodocs'], render: PageHeader };

export const Default = { args: { title: 'Users', description: '1,284 people have an account.', actions: Button({ label: 'Export', iconLeft: 'download' }) + Button({ label: 'Invite user', iconLeft: 'user-plus', variant: 'primary' }) } };
export const TitleOnly = { args: { title: 'Dashboard' } };
