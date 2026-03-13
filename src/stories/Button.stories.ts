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

export const DefaultStates: Story = {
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

export const PrimaryStates: Story = {
  render: () => html`
    <div style="display: flex; gap: 10px; align-items: center;">
      <button class="primary">Primary</button>
      <button class="primary pseudo-hover">Hover</button>
      <button class="primary pseudo-focus">Focus</button>
      <button class="primary pseudo-active">Active</button>
      <button class="primary" disabled>Disabled</button>
    </div>
  `,
};

export const SizesAndShapes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 20px;">
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="small">Small</button>
        <button>Default</button>
        <button class="large">Large</button>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="square small"><span class="icon">🚀</span></button>
        <button class="square"><span class="icon">🚀</span></button>
        <button class="square large"><span class="icon">🚀</span></button>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="circle small"><span class="icon">🚀</span></button>
        <button class="circle"><span class="icon">🚀</span></button>
        <button class="circle large"><span class="icon">🚀</span></button>
      </div>
    </div>
  `,
};

export const SecondaryStates: Story = {
  render: () => html`
    <div style="display: flex; gap: 10px; align-items: center;">
      <button class="secondary">Secondary</button>
      <button class="secondary pseudo-hover">Hover</button>
      <button class="secondary pseudo-focus">Focus</button>
      <button class="secondary pseudo-active">Active</button>
      <button class="secondary" disabled>Disabled</button>
    </div>
  `,
};

export const GhostStates: Story = {
  render: () => html`
    <div style="display: flex; gap: 10px; align-items: center;">
      <button class="ghost">Ghost</button>
      <button class="ghost pseudo-hover">Hover</button>
      <button class="ghost pseudo-focus">Focus</button>
      <button class="ghost pseudo-active">Active</button>
      <button class="ghost" disabled>Disabled</button>
    </div>
  `,
};

export const Icons: Story = {
  render: () => html`
    <div style="display: flex; gap: 10px; align-items: center;">
      <button>
        <span class="icon">🚀</span>
        <span>With Icon</span>
      </button>
      <button class="square" aria-label="Launch rocket">
        <span class="icon">🚀</span>
      </button>
      <button class="circle" aria-label="Launch rocket">
        <span class="icon">🚀</span>
      </button>
      <button disabled>
        <span class="icon">🚀</span>
        <span>Disabled Icon</span>
      </button>
      <button class="square" disabled>
        <span class="icon">🚀</span>
      </button>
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

export const WithIcon: Story = {
  render: (args) => html`
    <button class="${args.class}" ?disabled="${args.disabled}">
      <span class="icon">🚀</span>
      <span>${args.label}</span>
    </button>
  `,
  args: {
    label: 'Launch',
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

export const InfoStates: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="info">Info</button>
        <button class="info pseudo-hover">Hover</button>
        <button class="info pseudo-focus">Focus</button>
        <button class="info pseudo-active">Active</button>
        <button class="info" disabled>Disabled</button>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="info secondary">Secondary</button>
        <button class="info secondary pseudo-hover">Hover</button>
        <button class="info secondary pseudo-focus">Focus</button>
        <button class="info secondary pseudo-active">Active</button>
        <button class="info secondary" disabled>Disabled</button>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="info ghost">Ghost</button>
        <button class="info ghost pseudo-hover">Hover</button>
        <button class="info ghost pseudo-focus">Focus</button>
        <button class="info ghost pseudo-active">Active</button>
        <button class="info ghost" disabled>Disabled</button>
      </div>
    </div>
  `,
};

export const WarningStates: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="warning">Warning</button>
        <button class="warning pseudo-hover">Hover</button>
        <button class="warning pseudo-focus">Focus</button>
        <button class="warning pseudo-active">Active</button>
        <button class="warning" disabled>Disabled</button>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="warning secondary">Secondary</button>
        <button class="warning secondary pseudo-hover">Hover</button>
        <button class="warning secondary pseudo-focus">Focus</button>
        <button class="warning secondary pseudo-active">Active</button>
        <button class="warning secondary" disabled>Disabled</button>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="warning ghost">Ghost</button>
        <button class="warning ghost pseudo-hover">Hover</button>
        <button class="warning ghost pseudo-focus">Focus</button>
        <button class="warning ghost pseudo-active">Active</button>
        <button class="warning ghost" disabled>Disabled</button>
      </div>
    </div>
  `,
};

export const ErrorStates: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="error">Error</button>
        <button class="error pseudo-hover">Hover</button>
        <button class="error pseudo-focus">Focus</button>
        <button class="error pseudo-active">Active</button>
        <button class="error" disabled>Disabled</button>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="error secondary">Secondary</button>
        <button class="error secondary pseudo-hover">Hover</button>
        <button class="error secondary pseudo-focus">Focus</button>
        <button class="error secondary pseudo-active">Active</button>
        <button class="error secondary" disabled>Disabled</button>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="error ghost">Ghost</button>
        <button class="error ghost pseudo-hover">Hover</button>
        <button class="error ghost pseudo-focus">Focus</button>
        <button class="error ghost pseudo-active">Active</button>
        <button class="error ghost" disabled>Disabled</button>
      </div>
    </div>
  `,
};

export const SuccessStates: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="success">Success</button>
        <button class="success pseudo-hover">Hover</button>
        <button class="success pseudo-focus">Focus</button>
        <button class="success pseudo-active">Active</button>
        <button class="success" disabled>Disabled</button>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="success secondary">Secondary</button>
        <button class="success secondary pseudo-hover">Hover</button>
        <button class="success secondary pseudo-focus">Focus</button>
        <button class="success secondary pseudo-active">Active</button>
        <button class="success secondary" disabled>Disabled</button>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <button class="success ghost">Ghost</button>
        <button class="success ghost pseudo-hover">Hover</button>
        <button class="success ghost pseudo-focus">Focus</button>
        <button class="success ghost pseudo-active">Active</button>
        <button class="success ghost" disabled>Disabled</button>
      </div>
    </div>
  `,
};
