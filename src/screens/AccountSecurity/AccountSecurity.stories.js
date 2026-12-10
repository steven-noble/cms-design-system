import { SecurityAlert, SecurityStats, SessionList, SecurityNote, AccountStatusCard, ConsequenceList } from './AccountSecurity.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Card } from '../../components/Card/Card.js';
import { PanelDialog } from '../../components/Dialog/Dialog.js';

const alert = { title: '41 failed sign-ins from 185.220.101.14 across 26 accounts, 22h ago.', body: 'Looks like password guessing with a leaked list. Block the IP, then check the accounts it got close to.', action: 'Block this IP' };
const stats = [
  { label: 'Failed sign-ins, 24 hours', value: '41', sub: 'of 58 attempts' },
  { label: 'Accounts locked', value: '3', sub: 'last 48 hours' },
  { label: 'Suspicious', value: '42', sub: 'last 7 days', warn: true },
  { label: 'Stopped by a ban', value: '7', sub: '<a href="#">8 bans in force</a>' },
  { label: 'Staff without 2FA', value: '2', sub: 'of 14 admins and editors', warn: true },
];
const sessions = [
  { browser: 'Chrome on macOS', where: 'London, UK', when: 'Active now', current: true },
  { browser: 'Safari on iPhone', where: 'Reading, UK', when: '2h ago', device: 'phone' },
  { browser: 'Firefox on Windows', where: 'Frankfurt, DE', when: '5h ago', risk: 'New country and a known VPN address' },
];
const status = { help: 'Can sign in, book and list spaces.', facts: [['Email', 'Verified'], ['Two-step sign-in', 'On'], ['Last sign-in', '2h ago']], actions: [{ icon: 'mail', label: 'Reset password' }, { icon: 'log-out', label: 'Sign out everywhere' }], danger: 'Ban account' };

export default { title: 'Screens/Account Security', tags: ['autodocs'] };

export const SignInActivity = { render: () => PageHeader({ title: 'Sign-in activity', description: 'Last 14 days' }) + SecurityAlert(alert) + SecurityStats({ stats }) };
export const UserSecurityTab = { render: () => `<div class="sec-grid">${Card({ title: 'Signed in on', sub: '3 active sessions', padded: false, body: SessionList({ sessions }) })}${AccountStatusCard(status)}</div>` };
export const Alert = { render: SecurityAlert, args: alert };
export const AmberAlert = { render: SecurityAlert, args: { title: '2 staff accounts don’t use two-step sign-in.', body: 'Ask them to turn it on from their account menu.', action: 'Remind them', actionIcon: 'mail', amber: true } };
export const Stats = { render: SecurityStats, args: { stats } };
export const Sessions = { render: (a) => Card({ title: 'Signed in on', padded: false, body: SessionList(a) }), args: { sessions }, decorators: [(s) => `<div style="max-width:560px">${s()}</div>`] };
export const Note = { render: SecurityNote, args: { text: 'IP addresses are kept for 30 days, then deleted.' } };
export const AccountStatus = { render: AccountStatusCard, args: status, decorators: [(s) => `<div style="width:300px">${s()}</div>`] };
export const BanDialog = {
  render: () => PanelDialog({ title: 'Ban Alan Turing?', primary: 'Ban account', body: ConsequenceList({ items: [
    { icon: 'log-out', title: 'Signed out', body: 'on every device, straight away.' },
    { icon: 'eye', title: 'Listings hidden', body: '3 listings come off search.' },
    { icon: 'calendar', title: 'Bookings cancelled', body: '2 upcoming bookings are refunded in full.' },
  ] }) }),
};
