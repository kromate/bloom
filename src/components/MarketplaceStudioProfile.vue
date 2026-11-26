<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { currentScope, isIgnorable, parseSubjects, useMarketplaceLife, validateSeller, writeCall, type Seller } from '../marketplace.js'
import { isRecord } from '../domain.js'
import { readableError } from '../runtime.js'

const props = withDefaults(defineProps<{ seller?: Seller | null; enabled?: boolean; example?: boolean }>(), { seller: null, enabled: false, example: false })
const emit = defineEmits<{ saved: [seller: Seller] }>()
const form = reactive({ displayName: props.seller?.displayName || '', bio: props.seller?.bio || '', subjects: (props.seller?.subjects || []).join('\n') })
const busy = ref(false); const error = ref(''); const done = ref('')
const life = useMarketplaceLife(() => { busy.value = false })

const subjects = computed(() => parseSubjects(form.subjects))
const problem = computed(() => {
  if (!form.displayName.trim()) return 'Add the name learners will see.'
  if (subjects.value.length > 10) return 'Use at most 10 subjects.'
  if (subjects.value.some(item => item.length > 40)) return 'Each subject can be up to 40 characters.'
  return ''
})
const changed = computed(() => !props.seller || props.seller.displayName !== form.displayName.trim() || props.seller.bio !== form.bio.trim() || JSON.stringify(props.seller.subjects) !== JSON.stringify(subjects.value))
const readOnly = computed(() => !props.example && (props.seller?.status === 'restricted' || !props.enabled))

async function save() {
  if (busy.value || problem.value || readOnly.value || props.example) return
  busy.value = true; error.value = ''; done.value = ''
  try {
    const input = { expectedRevision: props.seller?.profileRevision ?? 0, displayName: form.displayName.trim(), bio: form.bio.trim(), subjects: subjects.value }
    const result = await writeCall('seller-save', input, { scope: currentScope(), slot: 'seller-save', signal: life.signal() })
    const seller = validateSeller(isRecord(result) ? result.seller : undefined)
    if (!seller) throw new Error('Bloom could not read the saved profile. Reload to check it.')
    done.value = seller.status === 'pending' ? 'Saved. Your profile is waiting for review.' : 'Saved.'
    emit('saved', seller)
  } catch (cause) { if (!isIgnorable(cause)) error.value = readableError(cause) } finally { busy.value = false }
}
</script>

<template>
  <form class="mk-panel mk-stack" @submit.prevent="save" aria-labelledby="mk-profile-title">
    <div><h2 id="mk-profile-title">{{ seller ? 'Your creator profile' : 'Apply to teach' }}</h2><p class="mk-note">This is shown publicly on your offers after the publisher approves it. Bloom does not verify credentials.</p></div>
    <p v-if="example" class="mk-box wait" role="status"><strong>Example draft review. This is not marketplace data.</strong>Shape your profile and see how it reads. Nothing is saved or sent to anyone.</p>
    <p v-else-if="seller?.status === 'restricted'" class="mk-box bad" role="status"><strong>Profile restricted</strong>{{ seller.restrictionReason || 'The publisher restricted this profile, so it cannot be changed here.' }}</p>
    <p v-else-if="!enabled" class="mk-box" role="status">Applications are not open yet.</p>
    <div class="field"><label for="mk-name">Public name</label><input id="mk-name" v-model="form.displayName" maxlength="80" required :disabled="readOnly || busy" autocomplete="off"></div>
    <div class="field"><label for="mk-bio">About you and your experience</label><textarea id="mk-bio" v-model="form.bio" maxlength="600" rows="5" :disabled="readOnly || busy" aria-describedby="mk-bio-help" /><small id="mk-bio-help">Up to 600 characters. State only what you can stand behind.</small></div>
    <div class="field"><label for="mk-subjects">Subjects</label><textarea id="mk-subjects" v-model="form.subjects" rows="3" :disabled="readOnly || busy" aria-describedby="mk-subj-help" /><small id="mk-subj-help">One per line or comma-separated. Up to 10, each up to 40 characters.</small></div>
    <p v-if="seller?.status === 'approved' && changed" class="mk-box wait" role="status"><strong>Changing this sends your profile back for review.</strong>Your offers are hidden from learners and cannot be bought until the publisher approves the new version.</p>
    <p v-if="problem && changed" class="mk-note" role="status">{{ problem }}</p>
    <p v-if="error" class="mk-box bad" role="alert">{{ error }}</p>
    <p v-if="done" class="mk-box good" role="status">{{ done }}</p>
    <div v-if="!example" class="mk-actions"><button class="btn" type="submit" :disabled="busy || readOnly || Boolean(problem) || !changed">{{ busy ? 'Saving…' : (seller ? 'Save profile' : 'Send for review') }}</button></div>
  </form>
</template>
