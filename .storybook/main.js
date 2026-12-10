import remarkGfm from 'remark-gfm';

/** @type { import('@storybook/html-vite').StorybookConfig } */
const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|mjs)'],
  addons: [
    // Docs is configured separately so MDX gets GitHub-flavoured Markdown (tables, task lists).
    { name: '@storybook/addon-essentials', options: { docs: false } },
    {
      name: '@storybook/addon-docs',
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-a11y',
  ],
  framework: { name: '@storybook/html-vite', options: {} },
  docs: { autodocs: 'tag' },
};
export default config;
