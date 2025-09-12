import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { ButtonComponent, IconButtonComponent, Color, Variant } from './button';
import { IconComponent } from '../icon/icon';

// Define a type for Storybook args that extends the component inputs
type ButtonStoryArgs = {
  color: Color;
  variant: Variant;
  disabled: boolean;
  label: string;  // Storybook-only property for content
};

const meta: Meta<ButtonStoryArgs> = {
  title: 'Atoms/Button',
  component: ButtonComponent,
  args: {
    color: 'primary',
    variant: 'contained',
    disabled: false,
    label: 'Action',
  },
  argTypes: {
    color: {
      control: 'radio',
      options: ['primary', 'inverted'],
    },
    variant: {
      control: 'radio',
      options: ['contained', 'outlined', 'text'],
    },
    disabled: {
      control: 'boolean',
    }
  },
  decorators: [
    moduleMetadata({
      imports: [IconButtonComponent, IconComponent],
    })
  ],
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<ButtonStoryArgs>;

export const ActionButton: Story = {
  render: (args) => ({
    props: { args },
    template: `
      <button ruiButton
        [color]="args.color"
        [disabled]="args.disabled"
        [variant]="args.variant">
        <span ruiIcon>download</span>
        ${args.label}
        <span ruiIcon>arrow_right</span>
      </button>
    `,
  }),
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/3gcrqy7MNDS7Zem1pxMWp5/Reward-Design-System-_DEVELOPMENT--Copy-?node-id=438-33424&t=85J6VXp1PvBaZCIt-0'
    }
  }
};

export const IconButton: Story = {
  render: (args) => ({
    props: { args },
    template: `
      <button ruiButtonIcon
        [color]="args.color"
        [disabled]="args.disabled"
        [variant]="args.variant">
        ${args.label}
      </button>
    `,
  }),
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/3gcrqy7MNDS7Zem1pxMWp5/Reward-Design-System-_DEVELOPMENT--Copy-?node-id=438-33424&t=85J6VXp1PvBaZCIt-0'
    }
  }
};
