import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { InputComponent, InputVariant } from './input';
import { IconComponent } from '../icon/icon';

type InputStoryArgs = {
  variant: InputVariant;
  disabled: boolean;
  focused: boolean;
  placeholder: string;
  value: string;
};

const meta: Meta<InputStoryArgs> = {
  title: 'Atoms/Input',
  component: InputComponent,
  args: {
    variant: 'primary',
    disabled: false,
    focused: false,
    placeholder: 'Search for anything...',
    value: '',
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['primary', 'secondary'],
    },
    disabled: {
      control: 'boolean',
    },
    focused: {
      control: 'boolean',
    },
    placeholder: {
      control: 'text',
    },
    value: {
      control: 'text',
    }
  },
  decorators: [
    moduleMetadata({ imports: [IconComponent] }),
  ],
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<InputStoryArgs>;


export const InputField: Story = {
  render: (args) => ({
    props: { args },
    template: `
      <rui-input [variant]="args.variant">
        <input
          type="text"
          [disabled]="args.disabled"
          [placeholder]="args.placeholder"
          [value]="args.value"
        />
      </rui-input>
    `,
  }),
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/3gcrqy7MNDS7Zem1pxMWp5/Reward-Design-System-_DEVELOPMENT--Copy-?node-id=422-31679&m=dev'
    }
  }
};

export const TextareaField: Story = {
  render: (args) => ({
    props: { args },
    template: `
      <rui-input [variant]="args.variant">
        <textarea
          [disabled]="args.disabled"
          [placeholder]="args.placeholder"
          [value]="args.value"
        ></textarea>
      </rui-input>
    `,
  }),
};

export const InputWithIcon: Story = {
  render: (args) => ({
    props: { args },
    template: `
      <rui-input [variant]="args.variant">
        <input
          [disabled]="args.disabled"
          [placeholder]="args.placeholder"
          [value]="args.value"
        />
        <rui-icon size="1.75rem">x</rui-icon>
      </rui-input>
    `,
  }),
};
