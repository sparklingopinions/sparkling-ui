import { ref } from 'vue'

import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'

import Editable from './Editable.vue'

const meta: Meta<typeof Editable> = {
  title: 'Components/Forms/Editable',
  component: Editable,
  args: { variant: 'text', placeholder: 'Add a role' },
  render: (args, { parameters }) => ({
    components: { Editable },
    setup: () => ({ args, value: ref(parameters.value ?? 'Head of growth') }),
    template: '<div class="max-w-md"><Editable v-bind="args" v-model="value" aria-label="Role" /></div>'
  })
}

export default meta
type Story = StoryObj<typeof Editable>

export const Text: Story = {}

export const Empty: Story = { parameters: { value: null } }

export const Multiline: Story = {
  args: { variant: 'multiline', placeholder: 'Add notes' },
  parameters: { value: 'Met at the conference.\nFollow up in May.' }
}

export const Title: Story = { args: { variant: 'title', placeholder: 'Name' }, parameters: { value: 'Ada Lovelace' } }

export const Disabled: Story = { args: { disabled: true } }

// Where the text starts and the box's edges: what must not move between reading and editing.
function edges(el: HTMLElement) {
  const box = el.getBoundingClientRect()
  const style = getComputedStyle(el)
  return {
    top: box.top,
    left: box.left,
    width: box.width,
    height: box.height,
    textTop: box.top + parseFloat(style.borderTopWidth) + parseFloat(style.paddingTop),
    textLeft: box.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft)
  }
}

const staysInPlace: Story['play'] = async ({ canvasElement }) => {
  const value = within(canvasElement).getByRole('button')
  const before = edges(value)
  await userEvent.click(value)
  const textarea = await within(canvasElement).findByRole('textbox')
  await waitFor(() => expect(edges(textarea)).toEqual(before))
}

export const Editing: Story = { play: staysInPlace }

export const EditingTitle: Story = { ...Title, play: staysInPlace }

export const EditingLongValue: Story = {
  parameters: { value: 'a.very.long.address.without.any.spaces@subdomain.example.com' },
  play: staysInPlace
}

export const EditingMultiline: Story = { ...Multiline, play: staysInPlace }
