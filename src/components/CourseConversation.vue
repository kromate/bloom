<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { buildConversation } from '../retention.js'
import type { Course } from '../domain.js'
interface PartnerSpace { id: string; sample: boolean }
interface ConversationDone { action?: string; publishType?: string; spaceId?: string; key?: string }
interface ConversationController {
  state: { done?: ConversationDone | null }
  converse(space: PartnerSpace, fields: unknown): { requestKey?: string } | null | undefined
}
const props = defineProps<{ course: Course; space: PartnerSpace; controller: ConversationController; idle?: boolean }>()
const message = ref(''), error = ref('')
const title = computed(() => props.course.title)
const context = computed(() => ({ courseTitle: title.value, catalogId: props.course.catalog?.catalogId || '', catalogRevision: props.course.catalog?.catalogRevision || 0 }))
const prompts = ['Introduce yourself and ask your partner a question.', 'Explain one idea from the lesson, then ask for an example.', 'Take turns: one person asks for help; the other explains.', 'Describe a picture or situation using what you have learned.']
const promptIndex = ref(0)
let sent: { key: string; text: string } | null = null
function send() {
  const built = buildConversation({ ...context.value, message: message.value })
  error.value = built.ok ? '' : built.error
  if (!built.ok || !props.idle || props.space.sample) return
  const run = props.controller.converse(props.space, built.fields)
  if (run?.requestKey) sent = { key: run.requestKey, text: message.value }
}
watch(() => props.controller.state.done, done => {
  if (done?.action !== 'publish' || done.publishType !== 'conversation' || done.spaceId !== props.space.id || !sent || done.key !== sent.key) return
  if (message.value === sent.text) message.value = ''
  sent = null
})
</script>

<template>
  <section class="conversation" :aria-label="`Practise ${title} with your partner`">
    <div class="conversation-heading"><span aria-hidden="true">↔</span><div><h5>Practise this course together</h5><p>{{ title }}</p></div></div>
    <p class="role-prompt">{{ prompts[promptIndex] }}</p>
    <button type="button" class="btn ghost small" @click="promptIndex=(promptIndex+1)%prompts.length">Another conversation idea</button>
    <p class="small">Agree to study this course with your partner. Your message shares the course title<span v-if="context.catalogId"> and library revision {{ context.catalogRevision }}</span>. Notes, answers and recordings stay private.</p>
    <form @submit.prevent="send">
      <label :for="`conversation-${space.id}`">Your turn</label>
      <textarea :id="`conversation-${space.id}`" v-model="message" maxlength="160" rows="3" placeholder="Write in the language you are learning, or explain an idea…" :disabled="!space.sample && !idle"></textarea>
      <div class="turn-actions"><small>{{ message.length }}/160 characters</small><button type="submit" class="btn small" :disabled="space.sample || !idle || !message.trim()">Send to partner</button></div>
      <p v-if="error" role="alert">{{ error }}</p>
      <p v-if="space.sample" class="small">Preview only. Connect Bloom to send a real conversation turn.</p>
    </form>
  </section>
</template>

<style scoped>
.conversation{margin-top:20px;padding:18px;border:1px solid #b2ced6;border-radius:18px;background:#edf7fa}.conversation-heading{display:flex;align-items:center;gap:12px}.conversation-heading>span{display:grid;place-items:center;width:42px;height:42px;border-radius:14px;background:#cde8ee;font-size:1.6rem}.conversation h5{font-size:1rem;margin:0}.conversation-heading p{margin:3px 0;font-size:.85rem}.role-prompt{font-weight:750;line-height:1.5}.conversation form{display:grid;gap:8px;margin-top:15px}.conversation label{font-weight:750}.conversation textarea{resize:vertical;width:100%;max-width:100%;box-sizing:border-box}.turn-actions{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.small{font-size:.83rem;color:var(--muted);line-height:1.55}p{overflow-wrap:anywhere}
</style>
