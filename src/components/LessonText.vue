<script setup lang="ts">
import { computed } from 'vue'
// Safe plain-text rendering for lessons. Blocks between ~~~ lines become code, single backticks mark inline code, and everything
// else is text. Output is built only from Vue text interpolation, so nothing in a lesson can inject markup.
const props = defineProps({ text: { type: String, default: '' }, inline: Boolean })
interface InlinePart { code: boolean; text: string }
interface CodeBlock { kind: 'code'; text: string }
interface ProseBlock { kind: 'prose'; paragraphs: InlinePart[][] }
type TextBlock = CodeBlock | ProseBlock
const parts = (value: string): InlinePart[] => String(value).split(/(`[^`\n]+`)/).filter(part => part !== '').map(part => part.length > 2 && part.startsWith('`') && part.endsWith('`') ? { code: true, text: part.slice(1, -1) } : { code: false, text: part })
const blocks = computed(() => {
  if (props.inline) return []
  const result: TextBlock[] = []; let code: string[] | null = null; let prose: string[] = []
  const flush = () => { if (prose.length) result.push({ kind: 'prose', paragraphs: prose.join('\n').split(/\n{2,}/).map(paragraph => paragraph.trim()).filter(Boolean).map(parts) }); prose = [] }
  for (const line of String(props.text).split('\n')) {
    if (line.trim() === '~~~') {
      if (code) { result.push({ kind: 'code', text: code.join('\n') }); code = null } else { flush(); code = [] }
    } else if (code) code.push(line)
    else prose.push(line)
  }
  if (code) result.push({ kind: 'code', text: code.join('\n') })
  flush()
  return result
})
const inlineParts = computed(() => parts(String(props.text).replace(/\s+/g, ' ')))
</script>
<template>
  <span v-if="inline" class="lesson-inline"><template v-for="(part, index) in inlineParts" :key="index"><code v-if="part.code">{{ part.text }}</code><template v-else>{{ part.text }}</template></template></span>
  <div v-else class="lesson-text">
    <template v-for="(block, index) in blocks" :key="index">
      <pre v-if="block.kind === 'code'" class="lesson-code" tabindex="0" aria-label="Code sample"><code>{{ block.text }}</code></pre>
      <template v-else><p v-for="(paragraph, pIndex) in block.paragraphs" :key="pIndex"><template v-for="(part, partIndex) in paragraph" :key="partIndex"><code v-if="part.code">{{ part.text }}</code><template v-else>{{ part.text }}</template></template></p></template>
    </template>
  </div>
</template>
<style scoped>
.lesson-text{display:grid;gap:14px;min-width:0}.lesson-text p{margin:0;white-space:pre-line;overflow-wrap:anywhere}code{padding:1px 6px;border-radius:6px;background:rgba(32,51,43,.09);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.92em;overflow-wrap:anywhere}.lesson-code{margin:0;padding:16px 18px;overflow-x:auto;border-radius:14px;background:#1f2d27;color:#f4f8ee;font-size:.9rem;line-height:1.6;white-space:pre;max-width:100%}.lesson-code code{padding:0;background:transparent;color:inherit;font-size:inherit;overflow-wrap:normal}.lesson-code:focus-visible{outline:3px solid #83b9ee;outline-offset:2px}
</style>
