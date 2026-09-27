import { describe, it, expect, beforeEach, afterEach } from 'vitest';

// Import styles
import '../scss/style.scss';
import '../scss/themes/pale-banana.css';
import '../scss/themes/lyons-blue.css';
import '../scss/themes/chili-oil.css';

describe('Avatar component and contrast', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.className = '';
    document.body.removeChild(container);
  });

  function getComputedColor(element: HTMLElement) {
    const style = window.getComputedStyle(element);
    let bgColor = style.backgroundColor;

    let parent = element.parentElement;
    while ((bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent') && parent) {
      bgColor = window.getComputedStyle(parent).backgroundColor;
      parent = parent.parentElement;
    }

    return {
      color: style.color,
      backgroundColor: bgColor,
    };
  }

  function getLuminance(colorString: string) {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    ctx.fillStyle = colorString;
    ctx.fillRect(0, 0, 1, 1);
    const data = ctx.getImageData(0, 0, 1, 1).data;

    const a = Array.from(data.slice(0, 3)).map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  }

  function getContrastRatio(color1: string, color2: string) {
    const lum1 = getLuminance(color1);
    const lum2 = getLuminance(color2);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return (brightest + 0.05) / (darkest + 0.05);
  }

  it('should render round avatar with two uppercase characters', () => {
    container.innerHTML = '<div class="avatar round primary">JD</div>';
    const avatar = container.querySelector('.avatar')!;

    expect(avatar.textContent?.trim()).toBe('JD');
    expect(avatar.classList.contains('round')).toBe(true);
    expect(avatar.classList.contains('primary')).toBe(true);
  });

  it('should render an avatar stack with 5 avatars', () => {
    container.innerHTML = `
      <div class="avatar-stack">
        <div class="avatar round primary">AL</div>
        <div class="avatar round info">BK</div>
        <div class="avatar round success">CR</div>
        <div class="avatar round warning">DW</div>
        <div class="avatar round error">EV</div>
      </div>
    `;

    const stack = container.querySelector('.avatar-stack')!;
    const avatars = stack.querySelectorAll('.avatar');

    expect(avatars.length).toBe(5);
    const initials = Array.from(avatars).map((el) => el.textContent?.trim());
    expect(initials).toEqual(['AL', 'BK', 'CR', 'DW', 'EV']);
  });

  it('should maintain WCAG AA contrast for semantic avatar variants', () => {
    document.body.className = 'pale-banana';
    container.innerHTML = `
      <div class="avatar round primary">JD</div>
      <div class="avatar round info">AB</div>
      <div class="avatar round success">TS</div>
      <div class="avatar round warning">MK</div>
      <div class="avatar round error">FL</div>
    `;

    const avatars = container.querySelectorAll<HTMLElement>('.avatar');
    avatars.forEach((avatar) => {
      const { color, backgroundColor } = getComputedColor(avatar);
      const ratio = getContrastRatio(color, backgroundColor);
      expect(ratio, `Contrast ratio for ${avatar.className} should be >= 4.5`).toBeGreaterThan(4.5);
    });
  });
});
