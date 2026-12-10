import { RichTextEditor } from './RichTextEditor.js';

export default { title: 'Patterns/Rich Text Editor', tags: ['autodocs'], render: RichTextEditor, args: { label: 'Page content' }, decorators: [(s) => `<div style="max-width:720px">${s()}</div>`] };

export const Empty = {};
export const WithContent = { args: { label: 'Page content', html: '<h2>Our spaces</h2><p>Book a room by the hour or the day. Every space includes <a href="#">fast Wi-Fi</a> and coffee.</p><ul><li>Meeting rooms</li><li>Event halls</li></ul><blockquote>The easiest booking we’ve ever made.</blockquote>' } };
export const Large = { args: { label: 'Article body', large: true, html: '<p>Long-form article body…</p>' } };
