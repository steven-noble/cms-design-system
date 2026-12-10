import { Tree } from './Tree.js';

export default { title: 'Patterns/Tree', tags: ['autodocs'], render: Tree };

export const Sitemap = {
  args: {
    root: {
      title: 'Home', path: '/',
      children: [
        { title: 'About us', path: '/about', status: 'Published', children: [{ title: 'Team', path: '/about/team', status: 'Published' }, { title: 'Careers', path: '/about/careers', status: 'Draft', tone: 'blue' }] },
        { title: 'Pricing', path: '/pricing', status: 'Scheduled', tone: 'amber' },
        { title: 'Blog', path: '/blog', status: 'Published', open: false, children: [{ title: 'Post' }] },
      ],
    },
  },
};
