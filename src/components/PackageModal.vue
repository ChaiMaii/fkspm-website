<template>
  <div class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal-panel" role="dialog" aria-modal="true" :aria-label="pkg.name">
      <div class="modal-header">
        <div>
          <div class="modal-title-row">
            <h2>{{ pkg.name }}</h2>
            <span class="version-pill">v{{ pkg.version }}</span>
            <span v-if="pkg.verified" class="verified-pill" title="Zero-Symbol Verified">
              ✓ zero-symbol
            </span>
          </div>
          <p class="modal-sub">
            by <strong>{{ pkg.author }}</strong> · {{ pkg.license }} ·
            {{ pkg.downloads.toLocaleString() }} downloads · updated {{ pkg.updatedAt }}
          </p>
        </div>
        <button class="icon-btn" @click="$emit('close')" aria-label="Close">✕</button>
      </div>

      <div class="install-bar">
        <code>fakepkg add {{ pkg.name }}</code>
        <button class="copy-btn" @click="$emit('copy', `fakepkg add ${pkg.name}`)">
          Copy
        </button>
      </div>

      <div class="modal-tabs">
        <button
          v-for="tab in ['Overview', 'Versions', 'Dependencies']"
          :key="tab"
          :class="['tab-btn', { active: activeTab === tab }]"
          @click="activeTab = tab"
        >
          {{ tab }}
          <span v-if="tab === 'Versions'" class="tab-count">{{ pkg.versions.length }}</span>
          <span v-if="tab === 'Dependencies'" class="tab-count">{{ pkg.dependencies.length }}</span>
        </button>
      </div>

      <div class="modal-body">
        <div v-if="activeTab === 'Overview'" class="tab-content">
          <p class="pkg-desc-full">{{ pkg.description }}</p>

          <h3>Quick Example (<code>main.fks</code>)</h3>
          <pre class="code-block"><code>{{ pkg.example }}</code></pre>

          <h3>Manifest Entry (<code>manifest.fks</code>)</h3>
          <pre class="code-block"><code>require {{ pkg.name }} version {{ pkg.version.replaceAll('.', ' ') }}</code></pre>

          <div class="tag-row">
            <span v-for="tag in pkg.tags" :key="tag" class="tag-chip">#{{ tag }}</span>
          </div>
        </div>

        <div v-else-if="activeTab === 'Versions'" class="tab-content">
          <div v-for="v in pkg.versions" :key="v.version" class="version-row">
            <div>
              <span class="version-pill">v{{ v.version }}</span>
              <span class="muted"> · released {{ v.date }}</span>
            </div>
            <span class="muted">{{ v.downloads.toLocaleString() }} downloads</span>
          </div>
        </div>

        <div v-else class="tab-content">
          <p v-if="pkg.dependencies.length === 0" class="muted">
            Zero external dependencies.
          </p>
          <div v-else class="dep-list">
            <div v-for="dep in pkg.dependencies" :key="dep" class="dep-card">
              <span>{{ dep }}</span>
              <span class="muted">FakeScript module</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  pkg: {
    type: Object,
    required: true,
  },
})

defineEmits(['close', 'copy'])

const activeTab = ref('Overview')

watch(
  () => props.pkg.name,
  () => {
    activeTab.value = 'Overview'
  }
)
</script>
