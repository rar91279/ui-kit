import { describe, it, expect, beforeAll, afterAll } from 'vitest';

import '../scss/style.scss';

/**
 * Contrast matrix: every theme × semantic variant × button kind × interaction state,
 * plus avatars. Runs in light mode ("unit" project) and dark mode ("unit-dark"
 * project, which forces prefers-color-scheme: dark).
 */

// Load theme CSS as text and inject it ourselves: side-effect CSS imports via
// import.meta.glob are not reliably applied in browser mode.
const themeCss = import.meta.glob<string>('../scss/themes/*.css', {
  eager: true,
  query: '?inline',
  import: 'default',
});

const themes = Object.keys(themeCss)
  .map((p) => p.split('/').pop()!.replace('.css', ''))
  .sort();

const themeStyle = document.createElement('style');
themeStyle.textContent = Object.values(themeCss).join('\n');
document.head.appendChild(themeStyle);

const variants = ['', 'primary', 'info', 'warning', 'error', 'success'];
const kinds = ['', 'secondary', 'ghost'];
const states = ['', 'pseudo-hover', 'pseudo-active'];

// WCAG 2.1 AA for normal text
const MIN_RATIO = 4.5;

const scheme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

function luminance(color: string) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)).map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** First non-transparent background, walking up the tree (ghost/secondary sit on the body). */
function effectiveBackground(el: Element | null): string {
  while (el) {
    const bg = getComputedStyle(el).backgroundColor;
    if (bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return bg;
    el = el.parentElement;
  }
  return 'white';
}

function contrastRatio(el: HTMLElement) {
  const a = luminance(getComputedStyle(el).color);
  const b = luminance(effectiveBackground(el));
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function cls(...parts: string[]) {
  return parts.filter(Boolean).join(' ');
}

describe(`Theme contrast matrix (${scheme} mode)`, () => {
  let container: HTMLDivElement;

  beforeAll(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterAll(() => {
    document.body.className = '';
    container.remove();
  });

  it('discovers and applies the themes', () => {
    expect(themes.length).toBeGreaterThan(0);
    // Every theme must actually change --base, otherwise the matrix silently tests the default.
    const bases = new Set(
      themes.map((theme) => {
        document.body.className = theme;
        return getComputedStyle(document.body).getPropertyValue('--base');
      }),
    );
    expect(bases.size).toBe(themes.length);
  });

  it.each(themes)('%s: semantic buttons and avatars meet WCAG AA', (theme) => {
    document.body.className = theme;
    container.innerHTML = '';

    for (const variant of variants) {
      for (const kind of kinds) {
        for (const state of states) {
          const button = document.createElement('button');
          button.className = cls(variant, kind, state);
          button.textContent = 'Label';
          container.appendChild(button);
        }
      }
      const avatar = document.createElement('span');
      avatar.className = cls('avatar', variant);
      avatar.textContent = 'AB';
      container.appendChild(avatar);
    }

    for (const el of Array.from(container.children) as HTMLElement[]) {
      const label = `<${el.tagName.toLowerCase()} class="${el.className}">`;
      expect.soft(contrastRatio(el), `${theme} (${scheme}) ${label}`).toBeGreaterThanOrEqual(MIN_RATIO);
    }
  });
});
