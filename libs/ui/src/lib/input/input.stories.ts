import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { InputComponent, InputVariant } from './input';

type InputStoryArgs = {
  variant: InputVariant;
  disabled: boolean;
  focused: boolean;
  placeholder: string;
  value: string;
};

const meta: Meta<InputStoryArgs> = {
  title: 'Atoms/Input',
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
    moduleMetadata({
      imports: [InputComponent],
    }),
  ],
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<InputStoryArgs>;


export const InputField: Story = {
  render: (args) => ({
    props: { args },
    template: `
      <rui-input 
        [variant]="args.variant" 
        [focused]="args.focused" 
        [disabled]="args.disabled"
      >
        <input
          type="text"
          class="rui-input__field"
          [disabled]="args.disabled"
          [placeholder]="args.placeholder"
          [value]="args.value"
          data-testid="input-field"
        />
      </rui-input>
    `,
  }),
  play: async ({ args, canvasElement }) => {
    if (args.focused) {
      const input = canvasElement.querySelector('[data-testid="input-field"]') as HTMLInputElement;
      if (input) {
        input.focus();
      }
    }
  },
};

export const TextareaField: Story = {
  render: (args) => ({
    props: { args },
    template: `
      <rui-input 
        [variant]="args.variant" 
        [focused]="args.focused" 
        [disabled]="args.disabled"
      >
        <textarea
          class="rui-input__field"
          [disabled]="args.disabled"
          [placeholder]="args.placeholder"
          [value]="args.value"
          data-testid="textarea-field"
        ></textarea>
      </rui-input>
    `,
  }),
  play: async ({ args, canvasElement }) => {
    if (args.focused) {
      const textarea = canvasElement.querySelector('[data-testid="textarea-field"]') as HTMLTextAreaElement;
      if (textarea) {
        textarea.focus();
      }
    }
  },
};