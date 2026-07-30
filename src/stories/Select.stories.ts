import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '../components/Select';

/**
 * A modern, accessible multiselect component that progressively enhances a native <select multiple>.
 * It uses the Popover API and CSS Anchor Positioning.
 */
const meta = {
  title: 'Components/Select',
  render: (args) => {
    return html`
      <div style="max-width: 300px;">
        <x-select>
          <select multiple ?disabled="${args.disabled}">
            ${(args.options as any[]).map((opt: any) => html`
              <option value="${opt.value}" ?selected="${opt.selected}">${opt.text}</option>
            `)}
          </select>
        </x-select>
      </div>
    `;
  },
  argTypes: {
    options: { control: 'object' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const defaultOptions = [
  { value: 'apple', text: 'Apple' },
  { value: 'banana', text: 'Banana', selected: true },
  { value: 'cherry', text: 'Cherry' },
  { value: 'date', text: 'Date', selected: true },
  { value: 'elderberry', text: 'Elderberry' },
];

export const Default: Story = {
  args: {
    options: defaultOptions,
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    options: defaultOptions,
    disabled: true,
  },
};

export const ManyOptions: Story = {
  args: {
    options: Array.from({ length: 20 }, (_, i) => ({
      value: `option-${i}`,
      text: `Option ${i + 1}`,
      selected: i < 3,
    })),
    disabled: false,
  },
};

export const SemanticVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 20px; max-width: 300px;">
      <div style="display: flex; flex-direction: column; gap: 5px;">
        <label>Primary</label>
        <x-select>
          <select multiple class="primary">
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
          </select>
        </x-select>
      </div>
      <div style="display: flex; flex-direction: column; gap: 5px;">
        <label>Info</label>
        <x-select>
          <select multiple class="info">
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
          </select>
        </x-select>
      </div>
      <div style="display: flex; flex-direction: column; gap: 5px;">
        <label>Success</label>
        <x-select>
          <select multiple class="success">
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
          </select>
        </x-select>
      </div>
    </div>
  `,
};
