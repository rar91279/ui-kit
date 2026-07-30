import { describe, it, expect, beforeEach, afterEach } from 'vitest';

// Import the component and styles
import './components/Select';
import '../scss/style.scss';
import '../scss/themes/pale-banana.css';
import '../scss/themes/lyons-blue.css';

describe('Select Component', () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.className = '';
    document.body.innerHTML = '';
  });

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

  function getComputedColors(element: HTMLElement) {
    const style = window.getComputedStyle(element);
    let bgColor = style.backgroundColor;
    let parent = element.parentElement;
    while ((bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent') && parent) {
      bgColor = window.getComputedStyle(parent).backgroundColor;
      parent = parent.parentElement;
    }
    return { color: style.color, backgroundColor: bgColor };
  }

  it('should initialize and hide native select when JS is enabled', async () => {
    container.innerHTML = `
      <x-select>
        <select multiple>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
        </select>
      </x-select>
    `;

    const xSelect = container.querySelector('x-select')!;
    await (xSelect as any).updateComplete;
    
    const nativeSelect = xSelect.querySelector('select')!;
    const trigger = xSelect.querySelector('.select-trigger') as HTMLButtonElement;

    expect(xSelect.getAttribute('data-select-enhanced')).toBe('true');
    // In Vitest browser environment, we check computed style
    expect(window.getComputedStyle(nativeSelect).display).toBe('none');
    expect(trigger).toBeDefined();
    expect(window.getComputedStyle(trigger).display).not.toBe('none');
    expect(trigger.textContent).toContain('Select items...');
  });

  it('should sync checkbox toggles to native select', async () => {
    container.innerHTML = `
      <x-select>
        <select multiple>
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
        </select>
      </x-select>
    `;

    const xSelect = container.querySelector('x-select')!;
    await (xSelect as any).updateComplete;

    const nativeSelect = xSelect.querySelector('select')! as HTMLSelectElement;
    const popover = xSelect.querySelector('.select-popover')!;
    const checkboxes = popover.querySelectorAll('input[type="checkbox"]');

    expect(nativeSelect.options[0].selected).toBe(false);

    // Toggle first checkbox
    (checkboxes[0] as HTMLInputElement).click();
    await (xSelect as any).updateComplete;
    
    expect(nativeSelect.options[0].selected).toBe(true);
    expect(xSelect.querySelector('.select-trigger span')!.textContent).toBe('Option 1');

    // Toggle second checkbox
    (checkboxes[1] as HTMLInputElement).click();
    await (xSelect as any).updateComplete;
    expect(nativeSelect.options[1].selected).toBe(true);
    expect(xSelect.querySelector('.select-trigger span')!.textContent).toBe('2 items selected');
  });

  it('should reflect disabled state from native select', async () => {
    container.innerHTML = `
      <x-select>
        <select multiple disabled>
          <option value="1">Option 1</option>
        </select>
      </x-select>
    `;

    const xSelect = container.querySelector('x-select')!;
    await (xSelect as any).updateComplete;

    const trigger = container.querySelector('.select-trigger') as HTMLButtonElement;
    expect(trigger.disabled).toBe(true);
  });

  it('should have good contrast for options in Pale Banana theme', async () => {
    document.body.className = 'pale-banana';
    container.innerHTML = `
      <x-select>
        <select multiple>
          <option value="1">Option 1</option>
        </select>
      </x-select>
    `;

    const xSelect = container.querySelector('x-select')!;
    await (xSelect as any).updateComplete;

    const option = container.querySelector('.select-option') as HTMLElement;
    const { color, backgroundColor } = getComputedColors(option);
    const ratio = getContrastRatio(color, backgroundColor);
    
    expect(ratio).toBeGreaterThan(4.5);
  });

  it('should have good contrast for options in Lyons Blue theme', async () => {
    document.body.className = 'lyons-blue dark';
    container.innerHTML = `
      <x-select>
        <select multiple>
          <option value="1">Option 1</option>
        </select>
      </x-select>
    `;

    const xSelect = container.querySelector('x-select')!;
    await (xSelect as any).updateComplete;

    const option = container.querySelector('.select-option') as HTMLElement;
    const { color, backgroundColor } = getComputedColors(option);
    const ratio = getContrastRatio(color, backgroundColor);
    
    expect(ratio).toBeGreaterThan(4.5);
  });

  it('should support semantic classes on the trigger', async () => {
    container.innerHTML = `
      <x-select>
        <select multiple class="primary">
          <option value="1">Option 1</option>
        </select>
      </x-select>
    `;

    const xSelect = container.querySelector('x-select')!;
    await (xSelect as any).updateComplete;

    const trigger = container.querySelector('.select-trigger') as HTMLButtonElement;
    expect(trigger.classList.contains('primary')).toBe(true);
  });

  it('should filter options based on search query', async () => {
    container.innerHTML = `
      <x-select>
        <select multiple>
          <option value="apple">Apple</option>
          <option value="banana">Banana</option>
          <option value="cherry">Cherry</option>
        </select>
      </x-select>
    `;

    const xSelect = container.querySelector('x-select')!;
    await (xSelect as any).updateComplete;

    const popover = xSelect.querySelector('.select-popover')!;
    const searchInput = popover.querySelector('input[type="search"]') as HTMLInputElement;

    // Initially all options are visible
    expect(popover.querySelectorAll('.select-option').length).toBe(3);

    // Type "ap"
    searchInput.value = 'ap';
    searchInput.dispatchEvent(new Event('input', { bubbles: true }));
    
    // Lit updates asynchronously, but since we are in a test environment with a browser, 
    // we might need to wait a tick if using standard Lit, but here we can just wait for update.
    await (xSelect as any).updateComplete;

    expect(popover.querySelectorAll('.select-option').length).toBe(1);
    expect(popover.querySelector('.select-option')!.textContent).toContain('Apple');

    // Type something that doesn't match
    searchInput.value = 'xyz';
    searchInput.dispatchEvent(new Event('input', { bubbles: true }));
    await (xSelect as any).updateComplete;

    expect(popover.querySelectorAll('.select-option').length).toBe(0);
    expect(popover.querySelector('.select-no-results')).toBeDefined();
    expect(popover.querySelector('.select-no-results')!.textContent).toContain('No results found');
  });
});
