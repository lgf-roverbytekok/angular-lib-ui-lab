import { Meta, Story } from '@storybook/angular';
import { ButtonComponent } from './button.component';
import { moduleMetadata } from '@storybook/angular';

export default {
  title: 'Components/Button',
  component: ButtonComponent,
  decorators: [
    moduleMetadata({
      imports: []
    })
  ],
  argTypes: {
    variant: { control: { type: 'select', options: ['primary', 'secondary', 'ghost'] } },
    size: { control: { type: 'select', options: ['sm', 'md', 'lg'] } }
  }
} as Meta<ButtonComponent>;

const Template: Story<ButtonComponent> = (args) => ({
  props: args,
  template: `<lgf-button [variant]="variant" [size]="size">{{ label }}</lgf-button>`
});

export const Primary = Template.bind({});
Primary.args = { variant: 'primary', size: 'md', label: 'Primary' };

export const Secondary = Template.bind({});
Secondary.args = { variant: 'secondary', size: 'md', label: 'Secondary' };

export const Ghost = Template.bind({});
Ghost.args = { variant: 'ghost', size: 'md', label: 'Ghost' };
