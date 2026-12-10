import { Toast } from './Toast.js';

export default { title: 'Components/Toast', tags: ['autodocs'], render: Toast, decorators: [(s) => `<div style="display:inline-grid;gap:8px">${s()}</div>`] };

export const Success = { args: { message: 'Page published' } };
export const WithUndo = { args: { message: '3 users archived', action: 'Undo' } };
export const Error = { args: { message: 'Couldn’t save. Try again.', error: true } };
