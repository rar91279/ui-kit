import { themes } from 'storybook/theming';

const darkQuery = matchMedia('(prefers-color-scheme: dark)');

// "system" (or unset) follows the OS preference
export const isDark = (scheme?: string) =>
  scheme === 'dark' || (scheme !== 'light' && darkQuery.matches);

export const storybookTheme = (scheme?: string) => (isDark(scheme) ? themes.dark : themes.light);
