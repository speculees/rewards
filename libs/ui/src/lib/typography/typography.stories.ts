import { Meta, StoryObj } from '@storybook/angular';
import { TypographyComponent } from './typography';

type TypographyStoryArgs = {
  color: string,
  variant: string
};

const meta: Meta<unknown> = {
  title: 'Atoms/Typography',
  component: TypographyComponent,
  tags: ['autodocs'],
  args: {
    color: 'primary',
    weight: 'regular',
  },
  argTypes: {
    weight: {
      control: 'radio',
      options: ['regular', 'bold']
    }
  }
};

export default meta;

export const Default: StoryObj<TypographyStoryArgs> = {
  render: (args) => ({
    props: { args },
    template: `
      <div ruiTypography
        [color]="args.color"
        [variant]="args.variant">
        Typography
      </div>

      <div style="margin-top: 2rem; display: flex; flex-direction: column;">
        <h1 ruiTypography [weight]="args.weight">H1</h1>
        <h2 ruiTypography [weight]="args.weight">H2</h2>
        <h3 ruiTypography [weight]="args.weight">H3</h3>
        <h4 ruiTypography [weight]="args.weight">H4</h4>
        <h5 ruiTypography [weight]="args.weight">H5</h5>
        <h6 ruiTypography [weight]="args.weight">H6</h6>

        <p ruiTypography [weight]="args.weight">Paragraph</p>
        <a ruiTypography [weight]="args.weight" href="#">Link</a>
        <small ruiTypography [weight]="args.weight">Small</small>
        <span ruiTypography [weight]="args.weight">Span</span>
        <strong ruiTypography [weight]="args.weight">Strong</strong>
        <em ruiTypography [weight]="args.weight">Emphasis</em>
      </div>
    `,
  }),
  parameters: {
    design: {
      type: 'figma',
      url: '',
    },
  }
};
