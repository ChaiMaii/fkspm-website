<template>
  <div class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal-box" role="dialog" aria-modal="true" :aria-label="pkg.name">
      <div class="modal-top">
        <div class="modal-title-group">
          <h2>{{ pkg.name }}</h2>
          <span class="badge badge-yellow">v{{ pkg.latest }}</span>
          <span class="badge badge-plain">{{ pkg.license }}</span>
        </div>
        <button class="brutal-btn btn-sm" @click="$emit('close')" aria-label="Close">CLOSE [ESC]</button>
      </div>

      <p class="modal-desc">{{ pkg.description }}</p>

      <div class="modal-meta-bar">
        <span>AUTHOR: <strong>{{ pkg.author }}</strong></span>
        <span v-if="pkg.repository">
          REPO:
          <a :href="pkg.repository" target="_blank" rel="noopener">{{ shortRepo(pkg.repository) }} ↗</a>
        </span>
      </div>

      <div class="cmd-strip">
        <code>$ fkspm add {{ pkg.name }}</code>
        <button class="brutal-btn btn-pink btn-sm" @click="$emit('copy', `fkspm add ${pkg.name}`)">
          COPY CMD
        </button>
      </div>

      <div class="tab-bar">
        <button
          v-for="tab in ['USAGE', 'VERSIONS', 'DEPENDENCIES']"
          :key="tab"
          :class="['tab-btn', { active: activeTab === tab }]"
          @click="activeTab = tab"
        >
          {{ tab }}
          <span v-if="tab === 'VERSIONS'">({{ versionEntries.length }})</span>
          <span v-if="tab === 'DEPENDENCIES'">({{ latestDeps.length }})</span>
        </button>
      </div>

      <div v-if="activeTab === 'USAGE'" class="tab-pane">
        <div class="code-label">manifest.fks</div>
        <pre class="code-box"><code>require {{ pkg.name }} version {{ pkg.latest.replaceAll('.', ' ') }}</code></pre>

        <div class="code-label">main.fks</div>
        <pre class="code-box"><code>import {{ pkg.name }}</code></pre>

        <div v-if="pkg.tags?.length" class="tag-list">
          <span v-for="tag in pkg.tags" :key="tag" class="tag-box">#{{ tag }}</span>
        </div>
      </div>

      <div v-else-if="activeTab === 'VERSIONS'" class="tab-pane">
        <div v-for="[ver, rel] in versionEntries" :key="ver" class="version-item">
          <div class="version-head">
            <span class="badge badge-cyan">v{{ ver }}</span>
            <a :href="rel.tarball" target="_blank" rel="noopener" class="tar-link">
              tar.gz ↗
            </a>
          </div>
          <div class="sha-row">
            <span class="sha-label">SHA-256:</span>
            <code class="sha-val">{{ rel.sha256 || 'unpinned (branch archive)' }}</code>
          </div>
        </div>
      </div>

      <div v-else class="tab-pane">
        <p v-if="latestDeps.length === 0" class="empty-note">
          NO EXTERNAL DEPENDENCIES FOR v{{ pkg.latest }}.
        </p>
        <div v-else class="dep-grid">
          <div v-for="[depName, depVer] in latestDeps" :key="depName" class="dep-row">
            <strong>{{ depName }}</strong>
            <span class="badge badge-plain">v{{ depVer }}</span>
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

const activeTab = ref('USAGE')

watch(
  () => props.pkg.name,
  () => {
    activeTab.value = 'USAGE'
  }
)

const versionEntries = computed(() =>
  Object.entries(props.pkg.versions || {}).sort((a, b) => b[0].localeCompare(a[0], undefined, { numeric: true }))
)

const latestDeps = computed(() => {
  const latestRel = props.pkg.versions?.[props.pkg.latest]
  return Object.entries(latestRel?.dependencies || {})
})

function shortRepo(url) {
  return url.replace(/^https?:\/\/(www\.)?/, '')
}
</script>
