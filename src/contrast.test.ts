import { describe, it, expect, beforeEach, afterEach } from 'vitest';

// Import styles - Vite will handle these
import '../scss/style.scss';
import '../scss/themes/pale-banana.css';
import '../scss/themes/lyons-blue.css';
import '../scss/themes/chili-oil.css';

describe('Contrast-aware colors', () => {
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
    
    // If background is transparent, we need to look at parent
    let parent = element.parentElement;
    while ((bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent') && parent) {
      bgColor = window.getComputedStyle(parent).backgroundColor;
      parent = parent.parentElement;
    }
    
    return {
      color: style.color,
      backgroundColor: bgColor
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
    
    const a = Array.from(data.slice(0, 3)).map(v => {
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

  function getLightness(colorString: string): number {
    if (colorString.startsWith('oklch')) {
      const match = colorString.match(/oklch\(([\d.]+)/);
      return match ? parseFloat(match[1]) : 0.5;
    }
    // Fallback for rgb
    const match = colorString.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!match) return 0.5;
    return getLuminance(colorString);
  }

  it('should have good contrast on Pale Banana theme (Light)', () => {
    document.body.className = 'pale-banana';
    container.innerHTML = '<button class="primary">Pale Banana</button>';
    const button = container.querySelector('button')!;
    
    const { color, backgroundColor } = getComputedColor(button);
    const ratio = getContrastRatio(color, backgroundColor);
    
    // WCAG 2.1 AA requires 4.5:1 for normal text
    expect(ratio).toBeGreaterThan(4.5);
    
    // In pale-banana, background is light (~90% L), so text should be dark
    expect(getLightness(color)).toBeLessThan(0.3); // Should be dark
  });

  it('should have good contrast on Lyons Blue theme (Dark)', () => {
    document.body.className = 'lyons-blue';
    container.innerHTML = '<button class="primary">Lyons Blue</button>';
    const button = container.querySelector('button')!;
    
    const { color, backgroundColor } = getComputedColor(button);
    const ratio = getContrastRatio(color, backgroundColor);
    
    expect(ratio).toBeGreaterThan(4.5);
    
    // In lyons-blue, background is dark (~36% L), so text should be light
    expect(getLightness(color)).toBeGreaterThan(0.9); // Should be very light
  });

  it('should have good contrast on Chili Oil theme (Dark)', () => {
    document.body.className = 'chili-oil';
    container.innerHTML = '<button class="primary">Chili Oil</button>';
    const button = container.querySelector('button')!;
    
    const { color, backgroundColor } = getComputedColor(button);
    const ratio = getContrastRatio(color, backgroundColor);
    
    expect(ratio).toBeGreaterThan(4.5);
    
    expect(getLightness(color)).toBeGreaterThan(0.9);
  });

  it('should maintain contrast for different semantic variants', () => {
    document.body.className = 'pale-banana';
    container.innerHTML = `
      <button class="primary">Primary</button>
      <button class="warning">Warning</button>
      <button class="success">Success</button>
      <button class="error">Error</button>
      <button class="info">Info</button>
    `;
    
    const buttons = container.querySelectorAll('button');
    buttons.forEach(button => {
      const { color, backgroundColor } = getComputedColor(button);
      const ratio = getContrastRatio(color, backgroundColor);
      expect(ratio, `Contrast ratio for ${button.className} should be >= 4.5`).toBeGreaterThan(4.5);
    });
  });

  it('should have good contrast for ghost buttons', () => {
    document.body.className = 'pale-banana';
    container.innerHTML = `
      <button class="ghost">Default Ghost</button>
      <button class="primary ghost">Primary Ghost</button>
      <button class="info ghost">Info Ghost</button>
    `;
    
    const buttons = container.querySelectorAll('button');
    buttons.forEach(button => {
      const { color, backgroundColor } = getComputedColor(button);
      const ratio = getContrastRatio(color, backgroundColor);
      expect(ratio, `Contrast ratio for ghost ${button.className} should be >= 4.5`).toBeGreaterThan(4.5);
    });
  });
});
