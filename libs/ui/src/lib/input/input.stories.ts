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
};

export const InputWithIcon: Story = {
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
        <span ruiIcon>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M2.92773 17.0711L17.0699 2.92896M2.92773 2.92915L17.0699 17.0713" stroke="#808080" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </span>
      </rui-input>
    `,
  }),
};