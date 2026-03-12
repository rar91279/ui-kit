import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

/**
 * Buttons are used to trigger actions.
 */
const meta = {
  title: 'Components/Button',
  render: (args) => html`
    <button class="${args.class}" ?disabled="${args.disabled}">
      ${args.label}
    </button>
  `,
  argTypes: {
    label: { control: 'text' },
    class: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  parameters: {
    pseudo: {
      hover: false,
      focus: false,
      active: false,
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Hovered: Story = {
  args: {
    label: 'Hovered',
    class: '',
  },
  parameters: {
    pseudo: { hover: true },
  },
};

export const Focused: Story = {
  args: {
    label: 'Focused',
    class: '',
  },
  parameters: {
    pseudo: { focus: true },
  },
};

export const Active: Story = {
  args: {
    label: 'Active',
    class: '',
  },
  parameters: {
    pseudo: { active: true },
  },
};

export const AllStates: Story = {
  render: () => html`
    <div style="display: flex; gap: 10px; align-items: center;">
      <button>Default</button>
      <button class="pseudo-hover">Hover</button>
      <button class="pseudo-focus">Focus</button>
      <button class="pseudo-active">Active</button>
      <button disabled>Disabled</button>
    </div>
  `,
};

export const Default: Story = {
  args: {
    label: 'Click me',
    class: '',
    disabled: false,
  },
};

export const IconButton: Story = {
  render: (args) => html`
    <button class="icon ${args.class}" ?disabled="${args.disabled}">
      <span class="icon">🚀</span>
    </button>
  `,
  args: {
    class: '',
    disabled: false,
  },
};

export const WithTooltip: Story = {
  render: (args) => html`
    <button data-tooltip="${args.tooltipText}" class="${args.class}" ?disabled="${args.disabled}">
      ${args.label}
    </button>
  `,
  args: {
    label: 'Hover for tooltip',
    tooltipText: 'I am a tooltip!',
    class: '',
    disabled: false,
  },
};
