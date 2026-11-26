<script setup lang="ts">
import { useRoute } from 'vue-router'
import BloomMark from './BloomMark.vue'
import BloomIcon from './home/BloomIcon.vue'
import StreakChip from './home/StreakChip.vue'
type NavIconName = 'learn' | 'friends' | 'explore' | 'profile'
interface NavItem { to: string; label: string; icon: NavIconName; match: (path: string) => boolean }
const route = useRoute()
const EXPLORE_PATHS = ['/explore', '/library', '/create', '/ask', '/courses/', '/learning', '/discover']
const nav: NavItem[] = [
  { to: '/learn', label: 'Learn', icon: 'learn', match: path => path === '/learn' || path.startsWith('/learn/') || path === '/start' },
  { to: '/friends', label: 'Friends', icon: 'friends', match: path => path === '/friends' },
  { to: '/explore', label: 'Explore', icon: 'explore', match: path => path === '/' || EXPLORE_PATHS.some(prefix => path === prefix || path.startsWith(prefix.endsWith('/') ? prefix : `${prefix}/`)) },
  { to: '/account', label: 'Profile', icon: 'profile', match: path => path === '/account' },
]
const active = (item: NavItem): boolean => item.match(route.path)
const current = (item: NavItem): 'page' | 'true' | undefined => active(item) ? (route.path === item.to ? 'page' : 'true') : undefined
</script>
<template>
  <div class="app-shell bloom-shell"><a class="skip-link" href="#main-content">Skip to learning</a>
    <aside class="sidebar on-dark">
      <RouterLink to="/learn" class="brand" aria-label="Bloom, go to Learn"><BloomMark/><span>Bloom</span></RouterLink>
      <nav class="shell-nav" aria-label="Primary navigation">
        <RouterLink v-for="item in nav" :key="item.to" :to="item.to" :class="{ 'section-active': active(item) }" :aria-current="current(item)"><span class="shell-icon"><BloomIcon :name="item.icon"/></span>{{ item.label }}</RouterLink>
      </nav>
      <section class="shell-today" aria-labelledby="shell-today-title"><h2 id="shell-today-title" class="shell-today__label">Today</h2><StreakChip variant="sidebar"/></section>
      <div class="shell-bar-stats"><StreakChip variant="bar"/></div>
    </aside>
    <main class="main-content" id="main-content"><slot/></main>
    <nav class="mobile-nav" aria-label="Mobile navigation"><RouterLink v-for="item in nav" :key="item.to" :to="item.to" :class="{ 'section-active': active(item) }" :aria-current="current(item)"><span class="shell-icon"><BloomIcon :name="item.icon"/></span><small>{{ item.label }}</small></RouterLink></nav>
  </div>
</template>
<style scoped>
.shell-nav{display:grid;gap:var(--s-1)}
.shell-nav a{display:flex;align-items:center;gap:var(--s-3);min-height:52px;padding:0 var(--s-3);border-radius:var(--r-md);color:var(--on-deep-2);font:700 1.0625rem/1.2 var(--font-display);text-decoration:none;transition:background-color var(--dur-ui) ease,color var(--dur-ui) ease,transform var(--dur-press) var(--ease-out)}
.shell-nav a:active{transform:scale(.97)}
.shell-nav a.section-active{background:var(--leaf);color:var(--forest-deep);font-weight:800;box-shadow:var(--edge-sm) var(--leaf-edge)}
@media (hover:hover) and (pointer:fine){.shell-nav a:not(.section-active):hover{background:rgb(255 255 255 / .08);color:var(--on-deep)}}
.shell-icon{display:grid;place-items:center;flex:none;width:24px;height:24px}
.shell-icon :deep(svg){width:24px;height:24px}
.shell-today{display:grid;gap:var(--s-2);min-width:0;margin-top:auto}
.shell-today__label{margin:0;padding:0 var(--s-1);color:var(--on-deep-2);font:600 var(--t-label)/1.4 var(--font-body);letter-spacing:0}
.shell-bar-stats{display:none}
@media (max-width:900px){
  .sidebar{position:sticky;top:0;z-index:25;height:64px}
  .shell-nav,.shell-today{display:none}
  .shell-bar-stats{display:block;margin-left:auto}
}
@media (max-width:360px){.brand span{display:none}}
</style>
