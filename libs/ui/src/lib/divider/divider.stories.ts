import { type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { DividerComponent, Orientation } from './divider';

type DividerStoryArgs = {
  orientation: Orientation;
};


const meta: Meta<DividerStoryArgs> = {
  title: 'Atoms/Divider',
  component: DividerComponent,
  tags: ['autodocs'],
  args: {
    orientation: 'horizontal',
  },
  argTypes: {
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'Toggles the divider between horizontal and vertical alignment.',
    },
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/2BtyHcDHwOUF5vMysSFXVc/Reward-Design-System-_DEVELOPMENT--Copy-?node-id=542-5698&m=dev',
    },
  },
  decorators: [
    moduleMetadata({
      imports: [CommonModule, DividerComponent],
    }),
  ],
};

export default meta;


type Story = StoryObj<DividerStoryArgs>;


/**
 * A divider is a thin line that groups content in lists and layouts.
 * It can be displayed horizontally (default) or vertically. Use the
 * `orientation` control below to toggle between states.
 */
export const Default: Story = {
  render: (args) => ({
    props: { args },
    // A simple container to demonstrate both orientations effectively
    template: `
      <div style="
        display: flex;
        width: 100%;
        height: 4rem;
        justify-content: center;
        align-items: center;
        font-family: sans-serif;
        gap: 1rem;
        flex-direction: {{ args.orientation === 'vertical' ? 'row' : 'column' }};
      ">
        <span>First Section</span>
        <rui-divider [orientation]="args.orientation"></rui-divider>
        <span>Second Section</span>
      </div>
    `,
  }),
};
