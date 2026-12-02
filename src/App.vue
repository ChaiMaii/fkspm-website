<template>
  <div :class="['shell', theme]">
    <!-- Floating Pill Navbar -->
    <header class="topbar-wrap">
      <div class="wrap">
        <div class="topbar-pill">
          <a href="#" class="brand" @click.prevent="resetFilters">
            <FksLogo :size="38" />
            <span class="brand-word">fkspm</span>
            <span class="pill-badge badge-lime">v{{ indexVersion }}</span>
          </a>

          <nav class="nav">
            <a href="#catalog" class="nav-pill">Packages</a>
            <a href="#cli" class="nav-pill">CLI</a>
            <a href="https://github.com/ChaiMaii/fkspm-index" target="_blank" rel="noopener" class="nav-pill">
              Submit ↗
            </a>
            <a href="https://chaimaii.github.io/fakescript-docs/" target="_blank" rel="noopener" class="nav-pill">
              Docs ↗
            </a>
            <button class="pill-btn btn-dark btn-sm" @click="toggleTheme">
              {{ theme === 'light' ? 'Dark' : 'Light' }}
            </button>
          </nav>
        </div>
      </div>
    </header>

    <!-- Colorful Bento Hero -->
    <section class="hero-section">
      <div class="wrap hero-bento">
        <!-- Main Hero Card (Apricot) -->
        <div class="bento-card card-apricot hero-main">
          <svg class="doodle doodle-star" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path d="M20 2 L24.5 15.5 L38 20 L24.5 24.5 L20 38 L15.5 24.5 L2 20 L15.5 15.5 Z" fill="#fffdf7" stroke="#161616" stroke-width="2.5" stroke-linejoin="round" />
          </svg>
          <svg class="doodle doodle-burst" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path d="M24 3 L27.5 14 L38 8 L33 19 L45 24 L33 29 L38 40 L27.5 34 L24 45 L20.5 34 L10 40 L15 29 L3 24 L15 19 L10 8 L20.5 14 Z" fill="#ff8566" stroke="#161616" stroke-width="2.5" stroke-linejoin="round" />
          </svg>

          <h1>FakeScript<br />Packages</h1>
          <p class="hero-lead">
            The zero-symbol package registry for <code>fksc</code>, powered directly by
            <code>fkspm-index</code>.
          </p>

          <div class="hero-actions">
            <a href="#catalog" class="pill-btn btn-dark">Browse {{ packages.length }} packages ↓</a>
            <a href="https://github.com/ChaiMaii/fkspm-index" target="_blank" rel="noopener" class="pill-btn btn-white">
              Submit package ↗
            </a>
          </div>
        </div>

        <!-- Right Side Stack: Lime Quick CLI Card + Pink Index Card -->
        <div class="hero-side">
          <div class="bento-card card-lime">
            <div class="card-kicker-row">
              <span class="pill-badge badge-white">Quick CLI</span>
              <button class="circle-btn btn-pink" @click="loadIndex" :disabled="status === 'loading'" title="Refresh live index">
                ↻
              </button>
            </div>

            <div class="cmd-pill-bar">
              <code>$ fkspm add {{ firstPkgName }}</code>
              <button class="pill-btn btn-apricot btn-xs" @click="copyCommand(`fkspm add ${firstPkgName}`)">
                Copy
              </button>
            </div>

            <div class="cmd-pill-bar">
              <code>$ fkspm search</code>
              <button class="pill-btn btn-sky btn-xs" @click="copyCommand('fkspm search')">
                Copy
              </button>
            </div>
          </div>

          <div class="bento-card card-pink mini-stats-card">
            <div class="mini-stat">
              <span class="mini-num">{{ packages.length }}</span>
              <span class="mini-label">Packages</span>
            </div>
            <div class="mini-divider"></div>
            <div class="mini-stat">
              <span class="mini-num">{{ totalVersions }}</span>
              <span class="mini-label">Releases</span>
            </div>
            <div class="mini-divider"></div>
            <a :href="INDEX_URL" target="_blank" rel="noopener" class="pill-btn btn-white btn-xs">
              index.json ↗
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Search & Pill Filters -->
    <section id="catalog" class="wrap controls-section">
      <div class="controls-card">
        <div class="search-row">
          <div class="search-pill">
            <span class="search-badge">Search</span>
            <input
              ref="searchInput"
              v-model="query"
              type="text"
              placeholder="Find packages, tags, or authors..."
              aria-label="Search packages"
            />
            <button v-if="query" class="pill-btn btn-coral btn-xs" @click="query = ''">Clear</button>
            <kbd v-else class="kbd-pill">/</kbd>
          </div>

          <select v-model="sortBy" class="pill-select" aria-label="Sort packages">
            <option value="name">Sort: A to Z</option>
            <option value="versions">Sort: Releases</option>
            <option value="author">Sort: Author</option>
          </select>
        </div>

        <div v-if="allTags.length > 0" class="filter-pills">
          <button
            :class="['filter-pill', { active: selectedTag === 'ALL' }]"
            @click="selectedTag = 'ALL'"
          >
            All ({{ packages.length }})
          </button>
          <button
            v-for="tag in allTags"
            :key="tag"
            :class="['filter-pill', { active: selectedTag === tag }]"
            @click="selectedTag = tag"
          >
            #{{ tag }}
          </button>
        </div>
      </div>
    </section>

    <!-- Package Cards -->
    <main class="wrap catalog">
      <div v-if="status === 'loading'" class="bento-card card-white state-box">
        <p class="state-title">Loading packages...</p>
        <p class="state-sub">Fetching <code>{{ INDEX_URL }}</code></p>
      </div>

      <div v-else-if="status === 'error'" class="bento-card card-coral state-box">
        <p class="state-title">Couldn't reach fkspm-index</p>
        <p class="state-sub">{{ errorMsg }}</p>
        <button class="pill-btn btn-dark" @click="loadIndex">Try again</button>
      </div>

      <div v-else-if="filteredPackages.length === 0" class="bento-card card-white state-box">
        <p class="state-title">No matching packages</p>
        <p class="state-sub">Try clearing your search or picking another tag.</p>
        <button class="pill-btn btn-pink" @click="resetFilters">Reset filters</button>
      </div>

      <div v-else class="pkg-grid">
        <article
          v-for="(pkg, idx) in filteredPackages"
          :key="pkg.name"
          :class="['bento-card', 'pkg-card', cardPalette(idx)]"
          @click="selectedPkg = pkg"
        >
          <div class="pkg-card-head">
            <h3>{{ pkg.name }}</h3>
            <span class="pill-badge badge-white">v{{ pkg.latest }}</span>
          </div>

          <p class="pkg-desc">{{ pkg.description }}</p>

          <div v-if="pkg.tags?.length" class="tag-list">
            <span
              v-for="tag in pkg.tags"
              :key="tag"
              class="tag-pill"
              @click.stop="selectedTag = tag"
            >
              #{{ tag }}
            </span>
          </div>

          <div class="pkg-card-foot">
            <div class="pkg-meta">
              <strong>{{ pkg.author }}</strong> · {{ pkg.license }}
            </div>
            <button
              class="pill-btn btn-dark btn-xs"
              @click.stop="copyCommand(`fkspm add ${pkg.name}`)"
            >
              + Add
            </button>
          </div>
        </article>
      </div>
    </main>

    <!-- Bottom Colorful Guide Cards -->
    <section id="cli" class="wrap guide-section">
      <div class="guide-grid">
        <div class="bento-card card-sky guide-card">
          <span class="pill-badge badge-white">01 · Install</span>
          <h2>Install with one command</h2>
          <pre class="code-box"><code>irm https://raw.githubusercontent.com/ChaiMaii/fakescript/main/install.ps1 | iex</code></pre>
          <a href="https://github.com/ChaiMaii/fkspm" target="_blank" rel="noopener" class="pill-btn btn-dark">
            fkspm CLI on GitHub ↗
          </a>
        </div>

        <div class="bento-card card-coral guide-card">
          <span class="pill-badge badge-white">02 · Publish</span>
          <h2>Share your package</h2>
          <p class="guide-text">
            Tag a release in your repo and open a PR adding
            <code>packages/&lt;name&gt;.json</code> to <code>fkspm-index</code>.
            GitHub Actions checks and publishes it automatically.
          </p>
          <a href="https://github.com/ChaiMaii/fkspm-index" target="_blank" rel="noopener" class="pill-btn btn-dark">
            Open fkspm-index ↗
          </a>
        </div>
      </div>
    </section>

    <!-- Rounded Pill Footer -->
    <footer class="wrap footer-wrap">
      <div class="footer-pill">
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
        <span class="pill-badge badge-lime">WTFPL</span>
      </div>
    </footer>

    <!-- Package Detail Modal -->
    <PackageModal
      v-if="selectedPkg"
      :pkg="selectedPkg"
      @close="selectedPkg = null"
      @copy="copyCommand"
    />

    <!-- Toast -->
    <transition name="pop">
      <div v-if="toastMsg" class="toast-pill">{{ toastMsg }}</div>
    </transition>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import FksLogo from './components/FksLogo.vue'
import PackageModal from './components/PackageModal.vue'

const INDEX_URL =
  import.meta.env.VITE_FKSPM_INDEX_URL ||
  'https://chaimaii.github.io/fkspm-index/index.json'

const CARD_COLORS = ['card-lime', 'card-pink', 'card-apricot', 'card-sky', 'card-coral']

const status = ref('loading')
const errorMsg = ref('')
const indexVersion = ref(1)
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

const totalVersions = computed(() =>
  packages.value.reduce((sum, p) => sum + Object.keys(p.versions || {}).length, 0)
)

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

function cardPalette(idx) {
  return CARD_COLORS[idx % CARD_COLORS.length]
}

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
  toastMsg.value = `Copied: ${cmd}`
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
