import '../src/styles/index.css';
import { addons } from '@storybook/preview-api';

/** Mirror the kit: no attribute means “follow the system”. */
const applyTheme = (theme = 'light') => {
  const root = document.documentElement;
  if (theme === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', theme);
};

// Decorators only wrap stories, so docs pages also listen for toolbar changes.
applyTheme('light');
const channel = addons.getChannel();
channel.on('setGlobals', ({ globals }) => applyTheme(globals?.theme));
channel.on('globalsUpdated', ({ globals }) => applyTheme(globals?.theme));

/** @type { import('@storybook/html').Preview } */
const preview = {
  globalTypes: {
    theme: {
      description: 'Colour theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'system', title: 'System' },
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (story, { globals }) => {
      applyTheme(globals.theme);
      return story();
    },
  ],
  parameters: {
    layout: 'padded',
    controls: { matchers: { color: /(background|color)$/i } },
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: ['Introduction', 'Design System', ['Overview', '*'], 'Foundations', 'Components', 'Patterns', 'Screens', 'Layout', 'Contributing', 'Changelog'],
      },
    },
  },
};
export default preview;
