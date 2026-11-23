<template>
  <div :class="['shell', theme]">
    <!-- Top Bar -->
    <header class="topbar">
      <div class="wrap topbar-inner">
        <a href="#" class="brand" @click.prevent="resetFilters">
          <FksLogo :size="38" />
          <span class="brand-word">fkspm</span>
          <span class="badge badge-yellow">INDEX v{{ indexVersion }}</span>
        </a>

        <nav class="nav">
          <a href="#catalog">CATALOG</a>
          <a href="#cli">CLI</a>
          <a href="https://github.com/ChaiMaii/fkspm-index" target="_blank" rel="noopener">SUBMIT ↗</a>
          <a href="https://chaimaii.github.io/fakescript-docs/" target="_blank" rel="noopener">DOCS ↗</a>
          <button class="brutal-btn btn-sm" @click="toggleTheme">
            {{ theme === 'light' ? 'DARK' : 'LIGHT' }}
          </button>
        </nav>
      </div>
    </header>

    <!-- Masthead / Search -->
    <section class="masthead">
      <div class="wrap masthead-grid">
        <div class="masthead-left">
          <div class="status-line">
            <span :class="['status-dot', status]"></span>
            <span v-if="status === 'loading'">FETCHING LIVE INDEX...</span>
            <span v-else-if="status === 'error'">INDEX UNREACHABLE</span>
            <span v-else>LIVE INDEX · {{ packages.length }} PKG · UPDATED {{ formattedUpdatedAt }}</span>
          </div>
          <h1>FAKESCRIPT<br />PACKAGE INDEX.</h1>
          <p class="lead">
            Git-backed, zero-symbol package registry for <code>fksc</code>.
            Pulls directly from <code>fkspm-index/index.json</code>.
          </p>
        </div>

        <div class="masthead-right">
          <div class="install-card">
            <div class="install-card-head">
              <span>QUICK INSTALL</span>
              <span class="badge badge-pink">ZERO SYMBOLS</span>
            </div>
            <div class="cmd-row">
              <code>$ fkspm search</code>
              <button class="brutal-btn btn-sm" @click="copyCommand('fkspm search')">COPY</button>
            </div>
            <div class="cmd-row">
              <code>$ fkspm add {{ firstPkgName }}</code>
              <button class="brutal-btn btn-pink btn-sm" @click="copyCommand(`fkspm add ${firstPkgName}`)">COPY</button>
            </div>
            <div class="install-card-foot">
              <a :href="INDEX_URL" target="_blank" rel="noopener">RAW index.json ↗</a>
              <button class="link-btn" @click="loadIndex" :disabled="status === 'loading'">
                REFRESH INDEX
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Search & Filter Bar -->
    <section id="catalog" class="controls-band">
      <div class="wrap">
        <div class="search-row">
          <div class="search-input-wrap">
            <span class="search-tag">SEARCH</span>
            <input
              ref="searchInput"
              v-model="query"
              type="text"
              placeholder="Filter by package name, tag, author, or description..."
              aria-label="Search packages"
            />
            <button v-if="query" class="clear-x" @click="query = ''">CLEAR</button>
            <kbd v-else class="kbd-key">/</kbd>
          </div>

          <select v-model="sortBy" class="brutal-select" aria-label="Sort packages">
            <option value="name">SORT: NAME A-Z</option>
            <option value="versions">SORT: RELEASES</option>
            <option value="author">SORT: AUTHOR</option>
          </select>
        </div>

        <div v-if="allTags.length > 0" class="filter-row">
          <button
            :class="['tag-filter', { active: selectedTag === 'ALL' }]"
            @click="selectedTag = 'ALL'"
          >
            ALL ({{ packages.length }})
          </button>
          <button
            v-for="tag in allTags"
            :key="tag"
            :class="['tag-filter', { active: selectedTag === tag }]"
            @click="selectedTag = tag"
          >
            #{{ tag }}
          </button>
        </div>
      </div>
    </section>

    <!-- Main Catalog -->
    <main class="wrap catalog">
      <div v-if="status === 'loading'" class="state-box">
        <p class="state-title">LOADING REGISTRY...</p>
        <p class="state-sub">Fetching <code>{{ INDEX_URL }}</code></p>
      </div>

      <div v-else-if="status === 'error'" class="state-box state-error">
        <p class="state-title">FAILED TO LOAD INDEX</p>
        <p class="state-sub">{{ errorMsg }}</p>
        <button class="brutal-btn btn-yellow" @click="loadIndex">RETRY FETCH</button>
      </div>

      <div v-else-if="filteredPackages.length === 0" class="state-box">
        <p class="state-title">NO PACKAGES FOUND</p>
        <p class="state-sub">No entries match your current filter.</p>
        <button class="brutal-btn btn-pink" @click="resetFilters">RESET FILTERS</button>
      </div>

      <div v-else class="pkg-grid">
        <article
          v-for="pkg in filteredPackages"
          :key="pkg.name"
          class="pkg-card"
          @click="selectedPkg = pkg"
        >
          <div class="pkg-card-head">
            <h3>{{ pkg.name }}</h3>
            <span class="badge badge-yellow">v{{ pkg.latest }}</span>
          </div>

          <p class="pkg-desc">{{ pkg.description }}</p>

          <div v-if="pkg.tags?.length" class="tag-list">
            <span
              v-for="tag in pkg.tags"
              :key="tag"
              class="tag-box"
              @click.stop="selectedTag = tag"
            >
              #{{ tag }}
            </span>
          </div>

          <div class="pkg-card-foot">
            <div class="pkg-info">
              <span>{{ pkg.author }}</span>
              <span>/</span>
              <span>{{ pkg.license }}</span>
              <span>/</span>
              <span>{{ Object.keys(pkg.versions || {}).length }} rel</span>
            </div>
            <button
              class="brutal-btn btn-pink btn-xs"
              @click.stop="copyCommand(`fkspm add ${pkg.name}`)"
            >
              + ADD
            </button>
          </div>
        </article>
      </div>
    </main>

    <!-- CLI & Publish Section -->
    <section id="cli" class="cli-section">
      <div class="wrap cli-grid">
        <div class="info-slab slab-cyan">
          <span class="slab-num">01 / CLI</span>
          <h2>INSTALL IN SECONDS</h2>
          <pre class="code-box"><code>$ fkspm init myapp
$ fkspm add {{ firstPkgName }}
$ fksc run main.fks</code></pre>
          <a href="https://github.com/ChaiMaii/fkspm" target="_blank" rel="noopener" class="brutal-btn btn-sm">
            GET FKSPM CLI ↗
          </a>
        </div>

        <div class="info-slab slab-pink">
          <span class="slab-num">02 / PUBLISH</span>
          <h2>ADD YOUR PACKAGE</h2>
          <p class="slab-text">
            Tag a release in your GitHub repo and open a PR adding
            <code>packages/&lt;name&gt;.json</code> to <code>fkspm-index</code>.
            GitHub Actions validates and publishes automatically.
          </p>
          <a href="https://github.com/ChaiMaii/fkspm-index" target="_blank" rel="noopener" class="brutal-btn btn-yellow btn-sm">
            OPEN FKSPM-INDEX ↗
          </a>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="wrap footer-inner">
        <div class="brand">
          <FksLogo :size="28" />
          <span class="brand-word">fkspm</span>
        </div>
        <div class="footer-links">
          <a href="https://github.com/ChaiMaii/fakescript" target="_blank" rel="noopener">fakescript</a>
          <a href="https://github.com/ChaiMaii/fkspm" target="_blank" rel="noopener">fkspm</a>
          <a href="https://github.com/ChaiMaii/fkspm-index" target="_blank" rel="noopener">fkspm-index</a>
          <a href="https://chaimaii.github.io/fakescript-website/" target="_blank" rel="noopener">website</a>
        </div>
        <span class="license-note">WTFPL · ZERO SYMBOLS</span>
      </div>
    </footer>

    <!-- Modal -->
    <PackageModal
      v-if="selectedPkg"
      :pkg="selectedPkg"
      @close="selectedPkg = null"
      @copy="copyCommand"
    />

    <!-- Toast -->
    <div v-if="toastMsg" class="toast-box">{{ toastMsg }}</div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import FksLogo from './components/FksLogo.vue'
import PackageModal from './components/PackageModal.vue'

const INDEX_URL =
  import.meta.env.VITE_FKSPM_INDEX_URL ||
  'https://chaimaii.github.io/fkspm-index/index.json'

const status = ref('loading') // loading | ready | error
const errorMsg = ref('')
const indexVersion = ref(1)
const updatedAt = ref('')
const packages = ref([])

const query = ref('')
const selectedTag = ref('ALL')
const sortBy = ref('name')
const selectedPkg = ref(null)
const theme = ref('light')
const toastMsg = ref('')
const searchInput = ref(null)

let toastTimer = null

const firstPkgName = computed(() => packages.value[0]?.name || 'examples')

const formattedUpdatedAt = computed(() => {
  if (!updatedAt.value) return 'JUST NOW'
  const d = new Date(updatedAt.value)
  if (Number.isNaN(d.getTime())) return updatedAt.value
  return d.toISOString().slice(0, 10)
})

const allTags = computed(() => {
  const set = new Set()
  for (const pkg of packages.value) {
    for (const t of pkg.tags || []) set.add(t)
  }
  return [...set].sort()
})

const filteredPackages = computed(() => {
  const q = query.value.trim().toLowerCase()
  const list = packages.value.filter((pkg) => {
    const matchTag =
      selectedTag.value === 'ALL' || (pkg.tags || []).includes(selectedTag.value)
    const matchQuery =
      !q ||
      pkg.name.toLowerCase().includes(q) ||
      (pkg.description || '').toLowerCase().includes(q) ||
      (pkg.author || '').toLowerCase().includes(q) ||
      (pkg.tags || []).some((t) => t.toLowerCase().includes(q))
    return matchTag && matchQuery
  })

  return [...list].sort((a, b) => {
    if (sortBy.value === 'versions') {
      return Object.keys(b.versions || {}).length - Object.keys(a.versions || {}).length
    }
    if (sortBy.value === 'author') {
      return (a.author || '').localeCompare(b.author || '')
    }
    return a.name.localeCompare(b.name)
  })
})

async function loadIndex() {
  status.value = 'loading'
  errorMsg.value = ''
  try {
    const res = await fetch(INDEX_URL, { cache: 'no-store' })
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} while fetching ${INDEX_URL}`)
    }
    const data = await res.json()
    indexVersion.value = data.version ?? 1
    updatedAt.value = data.updated_at || ''
    packages.value = Array.isArray(data.packages) ? data.packages : []
    status.value = 'ready'
  } catch (err) {
    errorMsg.value = err?.message || 'Network error'
    status.value = 'error'
  }
}

function resetFilters() {
  query.value = ''
  selectedTag.value = 'ALL'
  sortBy.value = 'name'
}

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

async function copyCommand(cmd) {
  try {
    await navigator.clipboard.writeText(cmd)
  } catch {
    // ignore clipboard errors
  }
  toastMsg.value = `COPIED: ${cmd}`
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMsg.value = ''
  }, 2000)
}

function onKeydown(e) {
  if (e.key === '/' && document.activeElement !== searchInput.value && !selectedPkg.value) {
    e.preventDefault()
    searchInput.value?.focus()
  } else if (e.key === 'Escape') {
    if (selectedPkg.value) {
      selectedPkg.value = null
    } else if (document.activeElement === searchInput.value) {
      query.value = ''
      searchInput.value?.blur()
    }
  }
}

onMounted(() => {
  loadIndex()
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>
