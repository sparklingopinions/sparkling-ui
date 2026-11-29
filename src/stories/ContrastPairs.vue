<script setup lang="ts">
import { onMounted, ref } from 'vue'

type Mode = 'light' | 'dark'

// `min: 3` marks a boundary or a focus ring, not text: WCAG 1.4.11 asks 3:1 of those. `wash` lays the text's colour
// over the background at that alpha, as a hover or pressed state does.
const pairs: { text: string; background: string; usage: string; min?: number; wash?: number }[] = [
  { text: 'ink', background: 'surface', usage: 'Headings, primary text' },
  { text: 'ink-emphasis', background: 'surface', usage: 'Secondary buttons, dialog titles' },
  { text: 'ink-body', background: 'surface', usage: 'Body text' },
  { text: 'ink-subtle', background: 'surface', usage: 'Ghost buttons, tabs, select options, links' },
  { text: 'ink-subtle', background: 'canvas', usage: 'Ghost buttons on the page background' },
  { text: 'ink-subtle', background: 'sunken', usage: 'Grey pills, table headers' },
  { text: 'ink-muted', background: 'surface', usage: 'Ledger labels, inline form hints, empty states, chips' },
  {
    text: 'ink-muted',
    background: 'canvas',
    usage: 'The same text, on the page background; muted link buttons in neutral notices'
  },
  { text: 'ink-faint', background: 'surface', usage: 'Placeholders' },
  { text: 'ink', background: 'raised', usage: 'Dialog, menu and popover titles' },
  { text: 'ink-emphasis', background: 'raised', usage: 'Dialog body text' },
  { text: 'ink-subtle', background: 'raised', usage: 'A dialog context, keys' },
  { text: 'ink-muted', background: 'raised', usage: 'Dialog hints' },
  { text: 'ink-faint', background: 'raised', usage: 'Placeholders in a dialog' },
  { text: 'ink', background: 'lifted', usage: 'The chosen segment' },
  { text: 'accent', background: 'surface', usage: 'Active tabs, the selected calendar day' },
  { text: 'accent', background: 'accent-wash', usage: 'Tinted buttons, sorted table headers, pressed toggles' },
  { text: 'ink-body', background: 'accent-wash', usage: 'Selected table rows' },
  { text: 'ink-muted', background: 'accent-wash', usage: 'Meta on selected list rows' },
  { text: 'ink-muted', background: 'sunken', usage: 'List group counts' },
  { text: 'accent', background: 'accent-soft', usage: 'Tinted and ghost-accent buttons and pressed toggles on hover' },
  { text: 'on-accent', background: 'accent-solid', usage: 'Primary buttons' },
  { text: 'on-accent', background: 'accent-hover', usage: 'Primary buttons on hover' },
  { text: 'on-contrast', background: 'contrast', usage: 'Contrast buttons' },
  { text: 'on-danger', background: 'danger-solid', usage: 'Danger buttons' },
  { text: 'on-danger', background: 'danger-hover', usage: 'Danger buttons on hover' },
  { text: 'danger', background: 'surface', usage: 'Danger outline buttons, errors' },
  {
    text: 'danger',
    background: 'danger-soft',
    usage: 'Danger pills, danger outline buttons on hover, link buttons in danger notices'
  },
  { text: 'success', background: 'success-soft', usage: 'Pills, link buttons in success notices' },
  { text: 'warning', background: 'warning-soft', usage: 'Pills, link buttons in warning notices' },
  { text: 'info', background: 'info-soft', usage: 'Pills' },
  { text: 'on-inverse', background: 'inverse', usage: 'Tooltips, toasts, ghost-inverse buttons' },
  { text: 'on-inverse', background: 'inverse', wash: 0.12, usage: 'Ghost-inverse buttons on hover' },
  { text: 'on-inverse', background: 'inverse', wash: 0.2, usage: 'Ghost-inverse buttons pressed' },
  { text: 'on-inverse', background: 'inverse', wash: 0.18, usage: 'Ghost-inverse toggles on' },
  { text: 'on-inverse', background: 'inverse', wash: 0.22, usage: 'Ghost-inverse toggles on, hovered' },
  { text: 'ink-body', background: 'sunken', usage: 'Tags, grey avatars' },
  { text: 'ink', background: 'sunken', usage: 'Copy blocks' },
  { text: 'accent', background: 'canvas', usage: 'Link and ghost-accent buttons on the page' },
  { text: 'ink-body', background: 'danger-soft', usage: 'Danger banners' },
  { text: 'ink-body', background: 'warning-soft', usage: 'Warning banners' },
  { text: 'ink-body', background: 'accent-soft', usage: 'Info banners' },
  { text: 'ink-body', background: 'canvas', usage: 'Neutral banners' },
  { text: 'warning', background: 'surface', usage: 'Text pills, a count past its soft limit' },
  { text: 'success', background: 'surface', usage: 'Text pills' },
  { text: 'info', background: 'surface', usage: 'Text pills' },
  { text: 'hue-blue-ink', background: 'hue-blue-soft', usage: 'Avatar initials' },
  { text: 'hue-green-ink', background: 'hue-green-soft', usage: 'Avatar initials' },
  { text: 'hue-orange-ink', background: 'hue-orange-soft', usage: 'Avatar initials' },
  { text: 'hue-pink-ink', background: 'hue-pink-soft', usage: 'Avatar initials' },
  { text: 'hue-purple-ink', background: 'hue-purple-soft', usage: 'Avatar initials' },
  { text: 'hue-slate-ink', background: 'hue-slate-soft', usage: 'Avatar initials' },
  { text: 'hue-red-ink', background: 'hue-red-soft', usage: 'Avatar initials' },
  { text: 'hue-amber-ink', background: 'hue-amber-soft', usage: 'Avatar initials' },
  { text: 'line-control', background: 'surface', usage: 'Checkbox and radio borders', min: 3 },
  { text: 'line-control', background: 'canvas', usage: 'The same borders, on the page background', min: 3 },
  { text: 'line-control', background: 'sunken', usage: 'The same borders, on sunken panels', min: 3 },
  { text: 'ink-muted', background: 'surface', usage: 'Field borders on hover', min: 3 },
  { text: 'accent', background: 'surface', usage: 'The focus ring', min: 3 },
  { text: 'accent', background: 'canvas', usage: 'The focus ring, on the page background', min: 3 },
  { text: 'accent', background: 'sunken', usage: 'The focus ring on a highlighted option', min: 3 },
  { text: 'accent', background: 'raised', usage: 'The focus ring in a dialog', min: 3 },
  { text: 'on-inverse', background: 'inverse', usage: 'The focus ring on toasts', min: 3 },
  { text: 'ink-muted', background: 'line-subtle', usage: 'Meter fills', min: 3 },
  { text: 'warning', background: 'line-subtle', usage: 'Meter fills nearly at the limit', min: 3 },
  { text: 'accent', background: 'line-subtle', usage: 'Accent meter fills', min: 3 }
]

const probes = ref<Record<Mode, HTMLElement | null>>({ light: null, dark: null })
const channels = ref<Record<Mode, Record<string, number[]>>>({ light: {}, dark: {} })

onMounted(() => {
  for (const mode of ['light', 'dark'] as const) {
    const style = getComputedStyle(probes.value[mode]!)
    for (const role of pairs.flatMap((pair) => [pair.text, pair.background])) {
      channels.value[mode][role] = style.getPropertyValue(`--sui-${role}`).trim().split(/\s+/).map(Number)
    }
  }
})

const luminance = (rgb: number[]) =>
  rgb
    .map((c) => (c / 255 <= 0.03928 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i]!, 0)

function ground(mode: Mode, pair: (typeof pairs)[number]) {
  const base = channels.value[mode][pair.background]
  const over = channels.value[mode][pair.text]
  if (!pair.wash || !base || !over) return base
  return base.map((c, i) => c + (over[i]! - c) * pair.wash!)
}

function ratio(mode: Mode, pair: (typeof pairs)[number]) {
  const a = channels.value[mode][pair.text]
  const b = ground(mode, pair)
  if (!a || !b) return 0
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (high + 0.05) / (low + 0.05)
}

const rgb = (channels?: number[]) => `rgb(${channels?.join(' ')})`
</script>

<template>
  <div class="bg-sui-surface p-6 text-sui-ink">
    <div :ref="(el) => (probes.light = el as HTMLElement)" data-mode="light" hidden />
    <div :ref="(el) => (probes.dark = el as HTMLElement)" data-mode="dark" hidden />
    <table class="w-full border-collapse text-left text-sm">
      <thead>
        <tr class="border-b border-sui-line text-13 text-sui-ink-body">
          <th class="py-2 pr-4 font-medium" scope="col">Colour on background</th>
          <th class="py-2 pr-4 font-medium" colspan="2" scope="colgroup">Light</th>
          <th class="py-2 pr-4 font-medium" colspan="2" scope="colgroup">Dark</th>
          <th class="py-2 font-medium" scope="col">Where it's used</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="pair in pairs"
          :key="`${pair.text}/${pair.background}/${pair.wash ?? 0}`"
          class="border-b border-sui-line-subtle"
        >
          <th class="py-2 pr-4 font-normal whitespace-nowrap" scope="row">
            <code class="text-13">{{ pair.text }}</code>
            <span class="text-sui-ink-body"> on </span>
            <code class="text-13">{{ pair.background }}</code>
            <span v-if="pair.wash" class="text-sui-ink-body"> + {{ pair.wash * 100 }}% wash</span>
          </th>
          <template v-for="mode in ['light', 'dark'] as const" :key="mode">
            <td class="py-2 pr-2">
              <span
                v-if="pair.min"
                class="flex h-7 w-24 items-center justify-center rounded-md border border-sui-line-subtle"
                :style="{ backgroundColor: rgb(ground(mode, pair)) }"
              >
                <span class="h-4 w-14 rounded-sm border-2" :style="{ borderColor: rgb(channels[mode][pair.text]) }" />
              </span>
              <span
                v-else
                class="inline-flex h-7 items-center rounded-md border border-sui-line-subtle px-2.5 font-medium whitespace-nowrap"
                :style="{ backgroundColor: rgb(ground(mode, pair)), color: rgb(channels[mode][pair.text]) }"
              >
                Add contact
              </span>
            </td>
            <td class="py-2 pr-4 whitespace-nowrap tabular-nums">
              {{ ratio(mode, pair).toFixed(2) }}
              <span v-if="ratio(mode, pair) < (pair.min ?? 4.5)" class="ml-1 font-medium text-sui-danger">
                Below AA
              </span>
            </td>
          </template>
          <td class="py-2 text-sui-ink-body">{{ pair.usage }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
