import { Card } from './Card.js';
import { Button } from '../Button/Button.js';

export default {
  title: 'Components/Card',
  tags: ['autodocs'],
  render: Card,
  decorators: [(s) => `<div style="max-width:560px">${s()}</div>`],
  args: { title: 'Details', body: '<p style="margin:0" class="sub">Card body content goes here.</p>' },
};

export const Default = {};
export const WithSubtitle = { args: { title: 'Audience', sub: 'Who receives it. Banned and deactivated users are always left out.' } };
export const WithAction = { args: { title: 'Signed in on', sub: '2 active sessions', action: Button({ size: 'sm', iconLeft: 'x', label: 'Sign out everywhere' }) } };
export const WithLink = { args: { title: 'Recent activity', action: '<a href="#">View all</a>' } };
export const Bare = { args: { title: undefined } };
