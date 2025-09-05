import { Meta, StoryObj } from "@storybook/angular";
import { IconComponent } from "./icon";

const meta: Meta<unknown> = {
  title: 'Atoms/Icon',
  component: IconComponent,
  args: {
    value: '&#xf101;',
  },
};

export default meta;

export const Default: StoryObj<IconComponent> = {
  render: (args) => ({
    props: { args },
    template: `<rui-icon>{{args.value}}</rui-icon>`,
  })
};
