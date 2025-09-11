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
    color: 'black',
    weight: 'regular',
  },
  argTypes: {
    color: {
      control: 'radio',
      options: ['black', 'white', 'red', 'green', 'blue', 'yellow']
    },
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
      <div style="display: flex; gap: 3rem; color: ${args.color}">
        <div style="margin-top: 2rem; display: flex; flex-direction: column; gap: 1rem">
          Base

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

        <div style="margin-top: 2rem; display: flex; flex-direction: column; gap: 2.5rem">
          Variants

          <div ruiTypography variant="title-hero">Title Hero</div>
          <div ruiTypography variant="title-page">Title Page</div>
          <div ruiTypography variant="subtitle">Subtitle</div>
          <div ruiTypography variant="heading">Heading</div>
          <div ruiTypography variant="subheading">Subheading</div>
          <div ruiTypography variant="body-base">Body Base</div>
          <div ruiTypography variant="body-base-strong">Body strong</div>
          <div ruiTypography variant="body-emphasis">Body Emphasis</div>
          <div ruiTypography variant="body-link">Body link</div>
          <div ruiTypography variant="body-small">Body small</div>
          <div ruiTypography variant="body-small-strong">Body small strong</div>
      </div>
    `,
  }),
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/Nnz2g04rOLr2j3OSTVdbqO/Reward_Design-System_1.0--Copy-?node-id=200-4368&m=dev',
    },
  }
};
