import { addons } from 'storybook/manager-api';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { isDark, storybookTheme } from './scheme';

// Sync the manager UI (sidebar, toolbar) with the "scheme" global
addons.register('ui-kit/scheme', (api) => {
  let lastDark: boolean | undefined;
  const apply = ({ globals }: { globals?: { scheme?: string } }) => {
    const dark = isDark(globals?.scheme);
    if (dark === lastDark) return;
    lastDark = dark;
    api.setOptions({ theme: storybookTheme(globals?.scheme) });
  };

  api.on(SET_GLOBALS, apply);
  api.on(GLOBALS_UPDATED, apply);
});
