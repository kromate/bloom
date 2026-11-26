<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { playSfx } from '../sound/sfx.js'
import { soundPrefs, toggleSoundEffects } from '../sound/prefs.js'
import BloomIcon from './home/BloomIcon.vue'
// The lesson's speaker button: sound effects on or off (never the language audio). M does the same while it is on screen.
const props = withDefaults(defineProps<{ shortcut?: boolean }>(), { shortcut: true })

function toggle(): void {
  toggleSoundEffects()
  // Turning sound on plays the "right answer" sound once, so the learner hears what they switched on.
  if (soundPrefs.effects) playSfx('correct')
}
function isTyping(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement
    || (target instanceof HTMLInputElement && !['button', 'checkbox', 'radio'].includes(target.type)))
}
function onKey(event: KeyboardEvent): void {
  if (event.key !== 'm' && event.key !== 'M') return
  if (event.metaKey || event.ctrlKey || event.altKey || event.repeat || event.defaultPrevented) return
  if (isTyping(event.target)) return
  // Not while a dialog (such as "Leave this lesson?") has the learner's attention.
  if (event.target instanceof Element && event.target.closest('dialog')) return
  event.preventDefault()
  toggle()
}
onMounted(() => { if (props.shortcut) window.addEventListener('keydown', onKey) })
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey) })
</script>
<template>
  <button
    type="button" class="sound-toggle" :class="{ off: !soundPrefs.effects }" :aria-pressed="soundPrefs.effects"
    aria-label="Sound effects" :aria-keyshortcuts="shortcut ? 'M' : undefined" @click="toggle"
  >
    <span class="icon" aria-hidden="true"><BloomIcon name="volume" /><span class="strike" /></span>
  </button>
</template>
<style scoped>
.sound-toggle{--gap:var(--paper);display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:var(--r-sm);background:transparent;color:var(--ink-2);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color var(--dur-ui) ease,color var(--dur-ui) ease}
.sound-toggle.off{color:var(--ink-3)}
.icon{position:relative;display:block;width:24px;height:24px}
.icon :deep(svg){width:24px;height:24px}
/* Off: a 2 px diagonal strike through the same icon, with a hairline of the ground colour so it reads as a cut */
.strike{position:absolute;left:50%;top:50%;width:26px;height:2px;margin:-1px 0 0 -13px;border-radius:1px;background:currentColor;box-shadow:0 0 0 1.5px var(--gap);transform:rotate(45deg) scaleX(0);transition:transform var(--dur-ui) var(--ease-out)}
.off .strike{transform:rotate(45deg) scaleX(1)}
@media (hover:hover) and (pointer:fine){.sound-toggle:hover{--gap:var(--sunken);background:var(--sunken);color:var(--ink)}}
@media (prefers-reduced-motion:reduce){.sound-toggle,.strike{transition:none}}
</style>
