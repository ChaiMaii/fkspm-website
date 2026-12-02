<template>
  <div class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal-box" role="dialog" aria-modal="true" :aria-label="pkg.name">
      <div class="modal-top">
        <div class="modal-title-group">
          <h2>{{ pkg.name }}</h2>
          <span class="pill-badge badge-lime">v{{ pkg.latest }}</span>
          <span class="pill-badge badge-white">{{ pkg.license }}</span>
        </div>
        <button class="circle-btn btn-coral" @click="$emit('close')" aria-label="Close">✕</button>
      </div>

      <p class="modal-desc">{{ pkg.description }}</p>

      <div class="modal-meta-row">
        <span class="meta-pill">by <strong>{{ pkg.author }}</strong></span>
        <a
          v-if="pkg.repository"
          :href="pkg.repository"
          target="_blank"
          rel="noopener"
          class="meta-pill meta-link"
        >
          {{ shortRepo(pkg.repository) }} ↗
        </a>
      </div>

      <div class="cmd-pill-bar">
        <code>$ fkspm add {{ pkg.name }}</code>
        <button class="pill-btn btn-pink" @click="$emit('copy', `fkspm add ${pkg.name}`)">
          Copy
        </button>
      </div>

      <div class="tab-pills">
        <button
          v-for="tab in ['Usage', 'Versions', 'Dependencies']"
          :key="tab"
          :class="['pill-tab', { active: activeTab === tab }]"
          @click="activeTab = tab"
        >
          {{ tab }}
          <span v-if="tab === 'Versions'" class="tab-badge">{{ versionEntries.length }}</span>
          <span v-if="tab === 'Dependencies'" class="tab-badge">{{ latestDeps.length }}</span>
        </button>
      </div>

      <div v-if="activeTab === 'Usage'" class="tab-pane">
        <div class="code-card">
          <span class="code-tag">manifest.fks</span>
          <pre class="code-box"><code>require {{ pkg.name }} version {{ pkg.latest.replaceAll('.', ' ') }}</code></pre>
        </div>

        <div class="code-card">
          <span class="code-tag">main.fks</span>
          <pre class="code-box"><code>import {{ pkg.name }}</code></pre>
        </div>

        <div v-if="pkg.tags?.length" class="tag-list">
          <span v-for="tag in pkg.tags" :key="tag" class="tag-pill">#{{ tag }}</span>
        </div>
      </div>

      <div v-else-if="activeTab === 'Versions'" class="tab-pane">
        <div v-for="[ver, rel] in versionEntries" :key="ver" class="version-card">
          <div class="version-head">
            <span class="pill-badge badge-sky">v{{ ver }}</span>
            <a :href="rel.tarball" target="_blank" rel="noopener" class="pill-btn btn-white btn-xs">
              tar.gz ↗
            </a>
          </div>
          <div class="sha-row">
            <span class="sha-label">SHA-256</span>
            <code class="sha-val">{{ rel.sha256 || 'unpinned (branch archive)' }}</code>
          </div>
        </div>
      </div>

      <div v-else class="tab-pane">
        <p v-if="latestDeps.length === 0" class="empty-note">
          No external dependencies for v{{ pkg.latest }}.
        </p>
        <div v-else class="dep-grid">
          <div v-for="[depName, depVer] in latestDeps" :key="depName" class="dep-row">
            <strong>{{ depName }}</strong>
            <span class="pill-badge badge-white">v{{ depVer }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  pkg: {
    type: Object,
    required: true,
  },
})

defineEmits(['close', 'copy'])

const activeTab = ref('Usage')

watch(
  () => props.pkg.name,
  () => {
    activeTab.value = 'Usage'
  }
)

const versionEntries = computed(() =>
  Object.entries(props.pkg.versions || {}).sort((a, b) =>
    b[0].localeCompare(a[0], undefined, { numeric: true })
  )
)

const latestDeps = computed(() => {
  const latestRel = props.pkg.versions?.[props.pkg.latest]
  return Object.entries(latestRel?.dependencies || {})
})

function shortRepo(url) {
  return url.replace(/^https?:\/\/(www\.)?/, '')
}
</script>
