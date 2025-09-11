import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { Color } from './button';
import { PillComponent } from './pill';
import { IconComponent } from '../icon/icon';

// Define a type for Storybook args that extends the component inputs
type ButtonStoryArgs = {
  color: Color;
  disabled: boolean;
  selected: boolean;
  label: string;  // Storybook-only property for content
};

const meta: Meta<ButtonStoryArgs> = {
  title: 'Atoms/Button',
  component: PillComponent,
  args: {
    color: 'primary',
    selected: false,
    label: '£23.28',
  },
  argTypes: {
    color: {
      control: 'radio',
      options: ['primary', 'inverted'],
    },
    disabled: {
      control: 'boolean',
    }
  },
  decorators: [
    moduleMetadata({
      imports: [IconComponent],
    })
  ],
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<ButtonStoryArgs>;

export const Pill: Story = {
  render: (args) => ({
    props: { args },
    template: `
      <button ruiPill
        [color]="args.color"
        [disabled]="args.disabled"
        [selected]="args.selected">
        ${args.label}
        <span ruiIcon>coin_stack</span>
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
