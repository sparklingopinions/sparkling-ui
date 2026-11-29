import type { Meta, StoryObj } from '@storybook/vue3-vite'

import Icon from '../Icon/Icon.vue'
import Button from './Button.vue'

const meta: Meta<typeof Button> = {
  title: 'Components/Actions/Button',
  component: Button,
  args: { variant: 'secondary', size: 'md', pill: false, iconOnly: false, iconPosition: 'start', disabled: false },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'tinted',
        'ghost',
        'ghost-accent',
        'contrast',
        'danger',
        'danger-outline',
        'ghost-inverse',
        'link',
        'link-muted'
      ]
    },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg'] },
    iconPosition: { control: 'inline-radio', options: ['start', 'end'] }
  },
  render: (args) => ({
    components: { Button, Icon },
    setup: () => ({ args }),
    template: '<Button v-bind="args">Add contact</Button>'
  })
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = { args: { variant: 'primary' } }

export const Secondary: Story = {}

export const Contrast: Story = { args: { variant: 'contrast' } }

export const DangerOutline: Story = { args: { variant: 'danger-outline' } }

export const Tinted: Story = { args: { variant: 'tinted' } }

export const Ghost: Story = { args: { variant: 'ghost' } }

export const GhostAccent: Story = { args: { variant: 'ghost-accent', size: 'xs' } }

export const Danger: Story = { args: { variant: 'danger' } }

export const Link: Story = { args: { variant: 'link' } }

export const LinkMuted: Story = { args: { variant: 'link-muted' } }

export const GhostInverse: Story = {
  args: { variant: 'ghost-inverse', size: 'sm' },
  render: (args) => ({
    components: { Button, Icon },
    setup: () => ({ args }),
    template: `<div class="flex items-center gap-2 rounded-lg bg-sui-inverse p-3 text-sui-on-inverse">
      <Button v-bind="args">Undo</Button>
      <Button v-bind="args"><Icon name="refresh" />Retry</Button>
      <Button v-bind="args" disabled>View</Button>
      <Button v-bind="args" aria-label="Close" icon-only><Icon name="close" /></Button>
    </div>`
  })
}

// A toggle: `pressed` sets aria-pressed and draws it on, a step past hover. In a row, wrap them in a Toolbar.
export const Pressed: Story = {
  render: () => ({
    components: { Button, Icon },
    template: `<div class="flex flex-col items-start gap-3">
      <div class="flex items-center gap-1 rounded-lg bg-sui-inverse p-1">
        <Button aria-label="Bold" icon-only pressed size="sm" variant="ghost-inverse"><Icon name="bold" /></Button>
        <Button aria-label="Italic" icon-only :pressed="false" size="sm" variant="ghost-inverse"><Icon name="italic" /></Button>
        <Button pressed size="xs" variant="ghost-inverse">H2</Button>
        <Button :pressed="false" size="xs" variant="ghost-inverse">H3</Button>
      </div>
      <div class="flex items-center gap-1">
        <Button aria-label="Bold" icon-only pressed size="sm" variant="ghost"><Icon name="bold" /></Button>
        <Button aria-label="Italic" icon-only :pressed="false" size="sm" variant="ghost"><Icon name="italic" /></Button>
        <Button pressed size="sm" variant="secondary">Show archived</Button>
        <Button :pressed="false" size="sm" variant="secondary">Show drafts</Button>
      </div>
    </div>`
  })
}

export const Sizes: Story = {
  render: (args) => ({
    components: { Button, Icon },
    setup: () => ({ args }),
    template: `
      <div class="flex items-center gap-3">
        <Button v-bind="args" size="xs">Extra small</Button>
        <Button v-bind="args" size="sm">Small</Button>
        <Button v-bind="args" size="md">Medium</Button>
        <Button v-bind="args" size="lg">Large</Button>
      </div>
    `
  })
}

export const WithIcon: Story = {
  args: { variant: 'primary' },
  render: (args) => ({
    components: { Button, Icon },
    setup: () => ({ args }),
    template: `<Button v-bind="args"><Icon name="plus" />Add contact</Button>`
  })
}

export const IconAtEnd: Story = {
  args: { iconPosition: 'end' },
  render: (args) => ({
    components: { Button, Icon },
    setup: () => ({ args }),
    template: `<Button v-bind="args">Add contact<Icon name="plus" /></Button>`
  })
}

export const IconOnly: Story = {
  args: { iconOnly: true },
  render: (args) => ({
    components: { Button, Icon },
    setup: () => ({ args }),
    template: `<Button v-bind="args" aria-label="Add contact"><Icon name="plus" /></Button>`
  })
}

export const Badge: Story = { args: { variant: 'primary', pill: true } }

export const Disabled: Story = { args: { variant: 'primary', disabled: true } }

export const AsLink: Story = {
  args: { variant: 'primary', asChild: true },
  render: (args) => ({
    components: { Button, Icon },
    setup: () => ({ args }),
    template: '<Button v-bind="args"><a href="#people">Open people</a></Button>'
  })
}
