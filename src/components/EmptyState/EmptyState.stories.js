import { EmptyState, ErrorState } from './EmptyState.js';
import { Button } from '../Button/Button.js';

export default { title: 'Components/Empty & Error State', tags: ['autodocs'], decorators: [(s) => `<div class="card">${s()}</div>`] };

export const Empty = { render: EmptyState, args: { title: 'No pages match', body: 'Try a different search or clear your filters.', action: Button({ label: 'Clear filters' }) } };
export const Error = { render: ErrorState, args: { title: 'Couldn’t load users', body: 'The server didn’t respond. Your changes are safe.', code: 'ERR 503 · req_8f2a', action: Button({ label: 'Try again', iconLeft: 'refresh' }) } };
