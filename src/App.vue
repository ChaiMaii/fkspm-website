<template>
  <div :class="['app-shell', theme]">
    <!-- Preview Banner -->
    <div class="preview-banner">
      <span>🚧 Local Mockup Preview — <strong>fakePKG</strong> registry &amp; CLI coming in a future release</span>
    </div>

    <!-- Top Navigation -->
    <header class="navbar">
      <div class="container nav-inner">
        <a href="#" class="brand" @click.prevent="resetFilters">
          <FksLogo :size="36" />
          <span class="brand-name">fake<strong>PKG</strong></span>
          <span class="beta-badge">preview</span>
        </a>

        <nav class="nav-links">
          <a href="#packages">Packages</a>
          <a href="#workflow">CLI Workflow</a>
          <a href="https://chaimaii.github.io/fakescript-docs/" target="_blank" rel="noopener">Docs</a>
          <a href="https://chaimaii.github.io/fakescript-website/" target="_blank" rel="noopener">FakeScript</a>
          <button
            class="theme-btn"
            @click="toggleTheme"
            :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          >
            {{ theme === 'dark' ? '☀️' : '🌙' }}
          </button>
        </nav>
      </div>
    </header>

    <!-- Hero & Search -->
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-badge">Zero-Symbol Package Manager for FakeScript</div>
        <h1>Find &amp; share <span class="accent">FakeScript</span> packages.</h1>
        <p class="hero-lead">
          Discover native, type-safe <code>.fks</code> modules with plain-English manifests,
          zero punctuation, and instant AOT compilation via <code>fksc</code>.
        </p>

        <div class="search-box">
          <span class="search-icon">⌕</span>
          <input
            ref="searchInput"
            v-model="query"
            type="text"
            placeholder="Search packages, tags, or authors (e.g. http, json, cli, ChaiMaii)..."
            aria-label="Search packages"
          />
          <button v-if="query" class="clear-btn" @click="query = ''" aria-label="Clear search">
            ✕
          </button>
          <kbd v-else class="kbd-hint">/</kbd>
        </div>

        <div class="hero-cli">
          <span class="cli-prompt">$</span>
          <code>fakepkg add http</code>
          <button class="copy-mini" @click="copyCommand('fakepkg add http')">Copy</button>
        </div>
      </div>
    </section>

    <!-- Stats Strip -->
    <section class="stats-strip">
      <div class="container stats-grid">
        <div class="stat-item">
          <span class="stat-val">{{ PACKAGES.length }}</span>
          <span class="stat-label">Mock Packages</span>
        </div>
        <div class="stat-item">
          <span class="stat-val">{{ totalDownloads.toLocaleString() }}</span>
          <span class="stat-label">Simulated Downloads</span>
        </div>
        <div class="stat-item">
          <span class="stat-val">{{ verifiedCount }}</span>
          <span class="stat-label">Zero-Symbol Verified</span>
        </div>
        <div class="stat-item">
          <span class="stat-val">0</span>
          <span class="stat-label">Punctuation Symbols</span>
        </div>
      </div>
    </section>

    <!-- Package Explorer -->
    <main id="packages" class="container explorer">
      <div class="toolbar">
        <div class="category-pills">
          <button
            v-for="cat in CATEGORIES"
            :key="cat"
            :class="['pill', { active: selectedCategory === cat }]"
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>

        <div class="sort-wrap">
          <label for="sort-select" class="muted">Sort:</label>
          <select id="sort-select" v-model="sortBy" class="sort-select">
            <option value="downloads">Most Downloaded</option>
            <option value="recent">Recently Updated</option>
            <option value="name">Alphabetical</option>
          </select>
        </div>
      </div>

      <p class="results-meta">
        Showing <strong>{{ filteredPackages.length }}</strong>
        {{ filteredPackages.length === 1 ? 'package' : 'packages' }}
        <span v-if="query"> matching "<strong>{{ query }}</strong>"</span>
        <span v-if="selectedCategory !== 'All'"> in <strong>{{ selectedCategory }}</strong></span>
      </p>

      <div v-if="filteredPackages.length === 0" class="empty-state">
        <p>No packages match your search.</p>
        <button class="pill active" @click="resetFilters">Reset filters</button>
      </div>

      <div v-else class="pkg-grid">
        <article
          v-for="pkg in filteredPackages"
          :key="pkg.name"
          class="pkg-card"
          @click="selectedPkg = pkg"
        >
          <div class="pkg-card-top">
            <div class="pkg-name-wrap">
              <h3>{{ pkg.name }}</h3>
              <span class="version-pill">v{{ pkg.version }}</span>
              <span v-if="pkg.verified" class="verified-dot" title="Zero-Symbol Verified">✓</span>
            </div>
            <span class="cat-badge">{{ pkg.category }}</span>
          </div>

          <p class="pkg-summary">{{ pkg.summary }}</p>

          <div class="tag-row">
            <span
              v-for="tag in pkg.tags"
              :key="tag"
              class="tag-chip"
              @click.stop="query = tag"
            >
              #{{ tag }}
            </span>
          </div>

          <div class="pkg-card-footer">
            <div class="pkg-meta">
              <span>by <strong>{{ pkg.author }}</strong></span>
              <span>· {{ pkg.downloads.toLocaleString() }} ↓</span>
              <span>· {{ pkg.license }}</span>
            </div>
            <button
              class="copy-btn-sm"
              @click.stop="copyCommand(`fakepkg add ${pkg.name}`)"
              title="Copy install command"
            >
              fakepkg add
            </button>
          </div>
        </article>
      </div>
    </main>

    <!-- CLI Workflow Preview -->
    <section id="workflow" class="workflow-section">
      <div class="container">
        <h2 class="section-title">How <code>fakePKG</code> will work</h2>
        <p class="section-sub">
          Pure English commands and zero-symbol manifests — designed to feel native to FakeScript.
        </p>

        <div class="workflow-grid">
          <div class="step-card">
            <span class="step-num">01</span>
            <h3>Initialize a project</h3>
            <pre class="code-block"><code>$ fakepkg init myapp
Created manifest.fks
Created main.fks</code></pre>
          </div>

          <div class="step-card">
            <span class="step-num">02</span>
            <h3>Add packages</h3>
            <pre class="code-block"><code>$ fakepkg add http
Resolved http 1.2.0
Updated manifest.fks</code></pre>
          </div>

          <div class="step-card">
            <span class="step-num">03</span>
            <h3>Import &amp; compile</h3>
            <pre class="code-block"><code>import http
let res be get of http contains say https example com end</code></pre>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container footer-inner">
        <div class="brand">
          <FksLogo :size="28" />
          <span class="brand-name">fake<strong>PKG</strong></span>
        </div>
        <p class="muted">
          Mockup for the future FakeScript package repository · Licensed under WTFPL
        </p>
      </div>
    </footer>

    <!-- Package Detail Modal -->
    <PackageModal
      v-if="selectedPkg"
      :pkg="selectedPkg"
      @close="selectedPkg = null"
      @copy="copyCommand"
    />

    <!-- Copy Toast -->
    <transition name="toast">
      <div v-if="toastMsg" class="toast">{{ toastMsg }}</div>
    </transition>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import FksLogo from './components/FksLogo.vue'
import PackageModal from './components/PackageModal.vue'
import { CATEGORIES, PACKAGES } from './data/packages.js'

const query = ref('')
const selectedCategory = ref('All')
const sortBy = ref('downloads')
const selectedPkg = ref(null)
const theme = ref('dark')
const toastMsg = ref('')
const searchInput = ref(null)

let toastTimer = null

const totalDownloads = computed(() =>
  PACKAGES.reduce((sum, p) => sum + p.downloads, 0)
)

const verifiedCount = computed(
  () => PACKAGES.filter((p) => p.verified).length
)

const filteredPackages = computed(() => {
  const q = query.value.trim().toLowerCase()
  const list = PACKAGES.filter((pkg) => {
    const matchCat =
      selectedCategory.value === 'All' || pkg.category === selectedCategory.value
    const matchQuery =
      !q ||
      pkg.name.toLowerCase().includes(q) ||
      pkg.summary.toLowerCase().includes(q) ||
      pkg.author.toLowerCase().includes(q) ||
      pkg.tags.some((t) => t.toLowerCase().includes(q))
    return matchCat && matchQuery
  })

  return [...list].sort((a, b) => {
    if (sortBy.value === 'downloads') return b.downloads - a.downloads
    if (sortBy.value === 'recent') return a.updatedOrder - b.updatedOrder
    return a.name.localeCompare(b.name)
  })
})

function resetFilters() {
  query.value = ''
  selectedCategory.value = 'All'
  sortBy.value = 'downloads'
}

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

async function copyCommand(cmd) {
  try {
    await navigator.clipboard.writeText(cmd)
  } catch {
    // fallback if clipboard API unavailable
  }
  toastMsg.value = `Copied: ${cmd}`
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMsg.value = ''
  }, 2200)
}

function handleKeydown(e) {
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

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>
