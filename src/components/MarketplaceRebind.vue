<script setup lang="ts">
import { ref } from 'vue'
import { currentScope, isIgnorable, profileInput, useMarketplaceLife, validateSeller, writeCall, type Seller } from '../marketplace.js'
import { isRecord } from '../domain.js'
import { readableError } from '../runtime.js'

const props = defineProps<{ seller: Seller }>()
const emit = defineEmits<{ done: [seller: Seller] }>()
const busy = ref(false); const error = ref('')
const life = useMarketplaceLife(() => { busy.value = false })
// Saving the unchanged profile re-links this device. Because no public field changes, approval is kept.
async function rebind() {
  if (busy.value) return
  busy.value = true; error.value = ''
  try {
    const input = profileInput(props.seller)
    const result = await writeCall('seller-save', input, { scope: currentScope(), slot: 'seller-save', signal: life.signal() })
    const seller = validateSeller(isRecord(result) ? result.seller : undefined)
    if (!seller) throw new Error('Bloom could not read the updated profile. Reload and try again.')
    emit('done', seller)
  } catch (cause) { if (!isIgnorable(cause)) error.value = readableError(cause) } finally { busy.value = false }
}
</script>

<template>
  <div class="mk-box wait" role="alert">
    <strong>Re-link this device</strong>
    Your creator profile is linked to an earlier session of Bloom. Re-link it to keep editing. Your profile text does not change and approval is kept.
    <p v-if="error" class="mk-box bad" role="alert">{{ error }}</p>
    <div class="mk-actions" style="margin-top:10px"><button class="btn" type="button" :disabled="busy" @click="rebind">{{ busy ? 'Re-linking…' : 'Re-link this device' }}</button></div>
  </div>
</template>
