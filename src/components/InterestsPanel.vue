<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { bloom } from '../store.js'
import { readableError } from '../runtime.js'
defineProps({ usable: Boolean, disabled: Boolean })
const emit = defineEmits<{ use: [label: string] }>()
interface InterestItem { id: string; label: string }
const box = bloom.interests
const label = ref(''), error = ref(''), message = ref('')
const full = computed(() => box.items.length >= 12)
const live = computed(() => bloom.state.mode === 'live')
onMounted(() => bloom.loadInterests())
async function add() {
  error.value = ''; message.value = ''
  const value = label.value
  try { await bloom.addInterest(value); if (label.value === value) label.value = ''; message.value = `Added “${value.trim()}”.` } catch (cause) { error.value = readableError(cause) }
}
async function remove(item: InterestItem) {
  error.value = ''; message.value = ''
  try { await bloom.removeInterest(item.id); message.value = `Removed “${item.label}”.` } catch (cause) { error.value = readableError(cause) }
}
</script>

<template>
  <section class="interests" aria-labelledby="interests-title">
    <h2 id="interests-title">Your interests</h2>
    <p class="note"><template v-if="usable">Choose an interest to start a course.</template><template v-else>Save the subjects you want to learn next.</template><template v-if="!live"> Example interests last until you reload.</template></p>
    <p v-if="box.status === 'loading'" role="status">Loading your interests…</p>
    <p v-if="box.status === 'error'" class="err" role="alert">{{ box.error }} <button type="button" class="link" @click="bloom.loadInterests()">Retry</button></p>
    <ul v-if="box.items.length" class="chips">
      <li v-for="item in box.items" :key="item.id"><button v-if="usable" type="button" class="use" :disabled="disabled || box.saving" @click="emit('use', item.label)">{{ item.label }}</button><span v-else>{{ item.label }}</span><button type="button" class="x" :aria-label="`Remove ${item.label}`" :disabled="disabled || box.saving" @click="remove(item)">×</button></li>
    </ul>
    <p v-else-if="box.status === 'ready'" class="note">No interests yet.</p>
    <form v-if="box.status === 'ready'" class="add" @submit.prevent="add">
      <label class="sr-only" for="interest-label">New interest</label>
      <input id="interest-label" v-model="label" maxlength="60" placeholder="e.g. street photography" :disabled="disabled || box.saving || full">
      <button class="btn secondary small" type="submit" :disabled="disabled || box.saving || full || !label.trim()">{{ box.saving ? 'Saving…' : full ? '12 interest limit' : 'Add' }}</button>
    </form>
    <p v-if="error" class="err" role="alert">{{ error }}</p>
    <p class="sr-only" role="status">{{ message }}</p>
  </section>
</template>

<style scoped>
.interests{min-width:0;padding:20px;border:1px solid var(--border);border-radius:20px;background:#fff}.interests h2{margin:0 0 6px;font-size:1.1rem}.note{margin:0 0 12px;color:var(--muted);font-size:.82rem}.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px;padding:0;list-style:none}.chips li{display:flex;align-items:center;max-width:100%;border:1px solid var(--border);border-radius:999px;background:#f1f7e9}.chips li>span,.use{min-height:44px;display:flex;align-items:center;padding:0 6px 0 14px;border:0;background:transparent;font-weight:700;overflow-wrap:anywhere;text-align:left}.x{min-width:44px;min-height:44px;border:0;background:transparent;color:#9a4638;font-size:1.3rem}.add{display:flex;gap:8px}.add .btn{min-height:44px}.add input{flex:1;min-width:0;min-height:44px;padding:0 12px;border:1px solid var(--border);border-radius:12px}.err{margin:10px 0 0;padding:8px 10px;border-radius:10px;background:#ffe9e2;color:#842e2a;font-size:.84rem;overflow-wrap:anywhere}.link{min-height:44px;border:0;background:transparent;color:var(--primary);font-weight:800;text-decoration:underline}@media(max-width:400px){.add{flex-direction:column}.add .btn{width:100%}}
</style>
