import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

/**
 * Avatars represent a user or entity using initials, images, or icons.
 */
const meta = {
  title: 'Components/Avatar',
  render: (args) => html`
    <div class="avatar ${args.class || 'round primary'}">
      ${args.initials || 'JD'}
    </div>
  `,
  argTypes: {
    initials: {
      control: 'text',
      description: 'Two uppercased characters to display inside the avatar',
      defaultValue: 'JD',
    },
    class: {
      control: 'text',
      description: 'CSS classes for shape, color, and size (e.g. "round primary", "round small info")',
      defaultValue: 'round primary',
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

/**
 * Default round colored avatar with two uppercased characters.
 */
export const Default: Story = {
  args: {
    initials: 'JD',
    class: 'round primary',
  },
};

/**
 * Round avatars with two uppercased characters in various semantic and palette colors.
 */
export const ColoredVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 20px;">
      <div>
        <h4 style="margin: 0 0 10px; font-size: 14px; opacity: 0.7;">Semantic Colors</h4>
        <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
          <div class="avatar round primary" title="Primary">JD</div>
          <div class="avatar round info" title="Info">AB</div>
          <div class="avatar round success" title="TS">TS</div>
          <div class="avatar round warning" title="MK">MK</div>
          <div class="avatar round error" title="FL">FL</div>
        </div>
      </div>
      <div>
        <h4 style="margin: 0 0 10px; font-size: 14px; opacity: 0.7;">Theme & Palette Colors</h4>
        <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
          <div class="avatar round mandarin-orange" title="Mandarin Orange">MO</div>
          <div class="avatar round alexandrite" title="Alexandrite">AX</div>
          <div class="avatar round teaberry" title="Teaberry">TB</div>
          <div class="avatar round lavender-blue" title="Lavender Blue">LB</div>
          <div class="avatar round salted-lime" title="Salted Lime">SL</div>
          <div class="avatar round hot-chocolate" title="Hot Chocolate">HC</div>
          <div class="avatar round burnished-lilac" title="Burnished Lilac">BL</div>
          <div class="avatar round caramel" title="Caramel">CA</div>
        </div>
      </div>
    </div>
  `,
};

/**
 * Round avatars across different size variants.
 */
export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 16px; align-items: center;">
      <div class="avatar round small primary" title="Small (32px)">SM</div>
      <div class="avatar round primary" title="Default (40px)">MD</div>
      <div class="avatar round large primary" title="Large (52px)">LG</div>
      <div class="avatar round xlarge primary" title="Extra Large (64px)">XL</div>
    </div>
  `,
};

/**
 * Supported avatar shapes: Round (Circle), Squircle, and Square.
 */
export const Shapes: Story = {
  render: () => html`
    <div style="display: flex; gap: 16px; align-items: center;">
      <div class="avatar round info" title="Round / Circle">RD</div>
      <div class="avatar squircle info" title="Squircle">SQ</div>
      <div class="avatar square info" title="Square">SQ</div>
    </div>
  `,
};

/**
 * Avatar stack variant with 5 round, colored avatars with two uppercased characters.
 */
export const AvatarStack: Story = {
  render: () => html`
    <div class="avatar-stack">
      <div class="avatar round primary" title="Alex Lee">AL</div>
      <div class="avatar round info" title="Beth Kim">BK</div>
      <div class="avatar round success" title="Carlos Rodriguez">CR</div>
      <div class="avatar round warning" title="Diana Wang">DW</div>
      <div class="avatar round error" title="Ethan Vance">EV</div>
    </div>
  `,
};

/**
 * Avatar stack variants in different sizes.
 */
export const StackSizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 20px;">
      <div>
        <h4 style="margin: 0 0 10px; font-size: 14px; opacity: 0.7;">Small Stack (5 avatars)</h4>
        <div class="avatar-stack small">
          <div class="avatar round small primary">AL</div>
          <div class="avatar round small info">BK</div>
          <div class="avatar round small success">CR</div>
          <div class="avatar round small warning">DW</div>
          <div class="avatar round small error">EV</div>
        </div>
      </div>
      <div>
        <h4 style="margin: 0 0 10px; font-size: 14px; opacity: 0.7;">Default Stack (5 avatars)</h4>
        <div class="avatar-stack">
          <div class="avatar round primary">AL</div>
          <div class="avatar round info">BK</div>
          <div class="avatar round success">CR</div>
          <div class="avatar round warning">DW</div>
          <div class="avatar round error">EV</div>
        </div>
      </div>
      <div>
        <h4 style="margin: 0 0 10px; font-size: 14px; opacity: 0.7;">Large Stack (5 avatars)</h4>
        <div class="avatar-stack large">
          <div class="avatar round large primary">AL</div>
          <div class="avatar round large info">BK</div>
          <div class="avatar round large success">CR</div>
          <div class="avatar round large warning">DW</div>
          <div class="avatar round large error">EV</div>
        </div>
      </div>
    </div>
  `,
};

/**
 * Avatars with tooltips showing full names on hover.
 */
export const WithTooltip: Story = {
  render: () => html`
    <div style="padding: 60px 20px; display: flex; justify-content: center;">
      <div class="avatar-stack">
        <div class="avatar round primary" data-tooltip="Alex Lee" data-tooltip-position="top">AL</div>
        <div class="avatar round info" data-tooltip="Beth Kim" data-tooltip-position="top">BK</div>
        <div class="avatar round success" data-tooltip="Carlos Rodriguez" data-tooltip-position="top">CR</div>
        <div class="avatar round warning" data-tooltip="Diana Wang" data-tooltip-position="top">DW</div>
        <div class="avatar round error" data-tooltip="Ethan Vance" data-tooltip-position="top">EV</div>
      </div>
    </div>
  `,
};
