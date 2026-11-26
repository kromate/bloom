<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import BloomMark from '../components/BloomMark.vue'

const SUPPORT_EMAIL = 'hello@goalmatic.io'
const UPDATED = '25 November 2026'

const route = useRoute()
const page = computed<'privacy' | 'terms'>(() => (route.path.startsWith('/terms') ? 'terms' : 'privacy'))
const title = computed(() => (page.value === 'terms' ? 'Terms of use' : 'Privacy policy'))

function setTitle() { document.title = `${title.value} · Bloom` }
onMounted(setTitle)
watch(page, setTitle)
</script>

<template>
  <div class="legal">
    <header class="legal__top">
      <a class="legal__brand" href="/" aria-label="Bloom home"><BloomMark /><span>Bloom</span></a>
      <nav class="legal__switch" aria-label="Legal pages">
        <RouterLink to="/privacy" :aria-current="page === 'privacy' ? 'page' : undefined">Privacy</RouterLink>
        <RouterLink to="/terms" :aria-current="page === 'terms' ? 'page' : undefined">Terms</RouterLink>
      </nav>
    </header>

    <main class="legal__main">
      <article class="legal__doc">
        <h1>{{ title }}</h1>
        <p class="legal__updated">Last updated {{ UPDATED }}</p>

        <template v-if="page === 'privacy'">
          <p class="legal__lead">This page explains what Bloom keeps about you, why, and how to have it deleted. We’ve kept it short and plain.</p>

          <h2>What we store</h2>
          <ul>
            <li><strong>Your account:</strong> your email address and, if you give one, your first name. If you sign in with Google, we receive your name and email from Google.</li>
            <li><strong>Your learning:</strong> the courses you start, your lesson results and answers, your daily goal and streak, and any notes you write.</li>
            <li><strong>Friends:</strong> if you pair up with someone, the check-ins you choose to share with them.</li>
          </ul>

          <h2>What stays on your device</h2>
          <p>When you record yourself saying a phrase, the recording stays in your browser so you can play it back. It is never uploaded to Bloom.</p>

          <h2>AI features</h2>
          <p>Some features use third-party AI providers, for example when you ask Bloom a question, ask it to draft a course, or play an AI voice. We only send what the feature needs, and only when you use it. Lessons and voices that are AI-made are labelled.</p>

          <h2>What we don’t do</h2>
          <p>We don’t sell your data, and we don’t share it with advertisers. We use your information only to run Bloom for you.</p>

          <h2>Keeping your data safe</h2>
          <p>Your data is stored with established cloud providers and sent over encrypted connections. Signing in uses one-time email codes or Google, so Bloom never holds a password for you.</p>

          <h2>Deleting your data</h2>
          <p>Email <a :href="`mailto:${SUPPORT_EMAIL}?subject=Delete%20my%20Bloom%20account`">{{ SUPPORT_EMAIL }}</a> from the address you sign in with and we’ll delete your account and learning data. You can also ask us for a copy of what we hold.</p>

          <h2>Questions</h2>
          <p>Write to <a :href="`mailto:${SUPPORT_EMAIL}`">{{ SUPPORT_EMAIL }}</a>.</p>
        </template>

        <template v-else>
          <p class="legal__lead">These terms cover your use of Bloom. By creating an account or continuing to use Bloom, you agree to them.</p>

          <h2>Your account</h2>
          <p>You need a working email address or Google account to sign in. Keep access to it, since that’s how you get back in. You’re responsible for what happens under your account.</p>

          <h2>Using Bloom fairly</h2>
          <ul>
            <li>Use Bloom to learn, and be kind to the people you pair up with.</li>
            <li>Don’t try to break, overload or copy the service, or use it to harass anyone.</li>
            <li>Don’t upload material you don’t have the right to use.</li>
          </ul>

          <h2>What Bloom is, and isn’t</h2>
          <p>Bloom’s lessons are drafted from published references and checked by native speakers over time. Anything not yet checked is labelled, and some voices are AI-generated. Bloom does not grade your pronunciation; you record yourself and compare. We work to keep lessons accurate, but we can’t promise every word is perfect, so please tell us when you spot a mistake.</p>

          <h2>AI features</h2>
          <p>Course drafts and answers produced with AI can be wrong. Check anything important before you rely on it. Courses you create are yours to edit.</p>

          <h2>Your content</h2>
          <p>Notes and courses you create belong to you. You let us store and show them to you, and to anyone you choose to share them with, so Bloom can work.</p>

          <h2>Changes and ending</h2>
          <p>We may update Bloom and these terms. If a change matters, we’ll tell you before it applies. You can stop using Bloom at any time and ask us to delete your account. We may suspend accounts that break these terms.</p>

          <h2>Liability</h2>
          <p>Bloom is provided as it is. To the extent the law allows, we aren’t liable for indirect losses from using it. Nothing here limits rights you have under the law where you live.</p>

          <h2>Contact</h2>
          <p>Questions about these terms: <a :href="`mailto:${SUPPORT_EMAIL}`">{{ SUPPORT_EMAIL }}</a>.</p>
        </template>

        <p class="legal__operator">Bloom is operated by Goalmatic Ltd (Nigeria).</p>
      </article>
    </main>

    <footer class="legal__foot">
      <a href="/">Back to Bloom</a>
      <span>© 2026 Bloom</span>
    </footer>
  </div>
</template>

<style scoped>
.legal{min-height:100vh;display:flex;flex-direction:column;background:var(--paper);color:var(--ink)}
.legal__top{display:flex;align-items:center;justify-content:space-between;gap:16px;width:min(100%,960px);margin:0 auto;padding:20px clamp(16px,4vw,32px)}
.legal__brand{display:inline-flex;align-items:center;gap:9px;min-height:44px;color:var(--ink);font-family:var(--font-display);font-weight:900;font-size:1.35rem;letter-spacing:-.03em;text-decoration:none}
.legal__brand :deep(.bloom-mark){width:30px;height:30px}
.legal__switch{display:flex;gap:4px}
.legal__switch a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:12px;color:var(--muted);font-weight:800;text-decoration:none}
.legal__switch a[aria-current='page']{background:#eaf5dc;color:var(--primary)}
.legal__main{flex:1;width:min(100%,960px);margin:0 auto;padding:16px clamp(16px,4vw,32px) 56px}
.legal__doc{max-width:42rem}
.legal__doc h1{margin:12px 0 6px;font-size:clamp(2.2rem,1.8rem + 2vw,3.1rem);font-weight:900;letter-spacing:-.04em;line-height:1.05}
.legal__updated{margin:0 0 28px;color:var(--muted);font-size:.92rem}
.legal__lead{font-size:1.15rem;line-height:1.55;color:#33463c}
.legal__doc h2{margin:36px 0 10px;font-size:1.3rem;font-weight:900;letter-spacing:-.015em}
.legal__doc p,.legal__doc li{line-height:1.65;color:#33463c}
.legal__doc ul{margin:0;padding-left:1.2em;display:grid;gap:8px}
.legal__doc a{color:var(--primary);font-weight:700;word-break:break-word}
.legal__operator{margin-top:48px;padding-top:18px;border-top:1px solid var(--border);font-size:.82rem;color:var(--muted)!important}
.legal__foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;width:min(100%,960px);margin:0 auto;padding:20px clamp(16px,4vw,32px) 32px;color:var(--muted);font-size:.9rem}
.legal__foot a{display:inline-flex;align-items:center;min-height:44px;color:var(--primary);font-weight:800}
</style>
