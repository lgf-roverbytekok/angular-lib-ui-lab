import { Meta, Story } from '@storybook/angular';
import { SfButtonComponent } from './sf-button.component';
import { moduleMetadata } from '@storybook/angular';

export default {
  title: 'Wrappers/Syncfusion Button',
  component: SfButtonComponent,
  decorators: [
    moduleMetadata({
      imports: []
    })
  ],
  argTypes: {
    variant: { control: { type: 'select', options: ['primary', 'secondary', 'ghost'] } }
  }
} as Meta<SfButtonComponent>;

const Template: Story<SfButtonComponent> = (args) => ({
  props: args,
  template: `<lgf-sf-button [variant]="variant">{{ label }}</lgf-sf-button>`
});

export const Primary = Template.bind({});
Primary.args = { variant: 'primary', label: 'SF Primary' };

export const Secondary = Template.bind({});
Secondary.args = { variant: 'secondary', label: 'SF Secondary' };
