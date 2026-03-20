<script setup lang="ts">
import { ref } from 'vue'
import { useAssetStore } from '../stores/assetStore'
import type { Category, ViewMode, SortOption } from '../types'

const store = useAssetStore()
const searchExpanded = ref(false)
const searchInput = ref<HTMLInputElement>()

const categories: { key: Category; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'photography', label: '摄影' },
  { key: 'vector', label: '矢量图' },
  { key: 'video', label: '视频' }
]

const sortOptions: { key: SortOption; label: string }[] = [
  { key: 'newest', label: '最新发布' },
  { key: 'popular', label: '最受欢迎' },
  { key: 'title', label: '按标题' }
]

function handleSearch(e: Event) {
  const target = e.target as HTMLInputElement
  store.setSearchQuery(target.value)
}

function toggleSearch() {
  searchExpanded.value = !searchExpanded.value
  if (searchExpanded.value) {
    setTimeout(() => {
      searchInput.value?.focus()
    }, 100)
  }
}

function selectCategory(category: Category) {
  store.setCategory(category)
}
</script>

<template>
  <header class="toolbar">
    <div class="mobile-category-filter">
      <div class="category-scroll">
        <button
          v-for="cat in categories"
          :key="cat.key"
          class="category-chip"
          :class="{ active: store.selectedCategory === cat.key }"
          @click="selectCategory(cat.key)"
        >
          {{ cat.label }}
        </button>
      </div>
    </div>
    
    <div class="toolbar-main">
      <div class="search-section" :class="{ expanded: searchExpanded }">
        <button class="search-toggle mobile-only" @click="toggleSearch">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
        </button>
        <div class="search-wrapper">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            ref="searchInput"
            type="text"
            class="search-input"
            placeholder="搜索素材..."
            :value="store.searchQuery"
            @input="handleSearch"
          />
        </div>
      </div>
      
      <div class="toolbar-actions">
        <div class="sort-select-wrapper">
          <select
            class="sort-select"
            :value="store.sortBy"
            @change="(e) => store.setSortBy((e.target as HTMLSelectElement).value as SortOption)"
          >
            <option v-for="opt in sortOptions" :key="opt.key" :value="opt.key">
              {{ opt.label }}
            </option>
          </select>
        </div>
        
        <div class="view-toggle">
          <button
            class="view-btn"
            :class="{ active: store.viewMode === 'grid' }"
            @click="store.setViewMode('grid')"
            title="网格视图"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <rect x="3" y="3" width="7" height="7" rx="1"/>
              <rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/>
              <rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
          </button>
          <button
            class="view-btn"
            :class="{ active: store.viewMode === 'list' }"
            @click="store.setViewMode('list')"
            title="列表视图"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <rect x="3" y="4" width="18" height="4" rx="1"/>
              <rect x="3" y="10" width="18" height="4" rx="1"/>
              <rect x="3" y="16" width="18" height="4" rx="1"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
    
    <div class="results-info">
      <span class="results-count">共 {{ store.filteredAssets.length }} 个素材</span>
    </div>
  </header>
</template>

<style scoped>
.toolbar {
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  padding: 16px 24px;
  position: sticky;
  top: 0;
  z-index: 50;
}

.mobile-category-filter {
  display: none;
  margin-bottom: 16px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.mobile-category-filter::-webkit-scrollbar {
  display: none;
}

.category-scroll {
  display: flex;
  gap: 8px;
}

.category-chip {
  flex-shrink: 0;
  padding: 8px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  background: #ffffff;
  font-size: 13px;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.category-chip:hover {
  border-color: #4F46E5;
  color: #4F46E5;
}

.category-chip.active {
  background: #4F46E5;
  border-color: #4F46E5;
  color: #ffffff;
}

.toolbar-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.search-section {
  display: flex;
  align-items: center;
  flex: 1;
  max-width: 400px;
}

.search-toggle {
  display: none;
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  cursor: pointer;
  color: #6b7280;
}

.search-toggle .icon {
  width: 20px;
  height: 20px;
}

.search-wrapper {
  flex: 1;
  position: relative;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: #9ca3af;
}

.search-input {
  width: 100%;
  padding: 12px 14px 12px 42px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-size: 14px;
  background: #f9fafb;
  transition: all 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: #4F46E5;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

.search-input::placeholder {
  color: #9ca3af;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sort-select-wrapper {
  position: relative;
}

.sort-select {
  appearance: none;
  padding: 10px 36px 10px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  font-size: 13px;
  background: #ffffff;
  cursor: pointer;
  transition: all 0.2s ease;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
}

.sort-select:focus {
  outline: none;
  border-color: #4F46E5;
}

.view-toggle {
  display: flex;
  background: #f3f4f6;
  border-radius: 10px;
  padding: 4px;
}

.view-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  border-radius: 8px;
  cursor: pointer;
  color: #9ca3af;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.view-btn:hover {
  color: #6b7280;
}

.view-btn.active {
  background: #ffffff;
  color: #4F46E5;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.view-btn svg {
  width: 18px;
  height: 18px;
}

.results-info {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #f3f4f6;
}

.results-count {
  font-size: 13px;
  color: #9ca3af;
}

@media (max-width: 768px) {
  .toolbar {
    padding: 12px 16px;
  }

  .mobile-category-filter {
    display: block;
  }

  .search-section {
    max-width: none;
  }

  .search-toggle.mobile-only {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .search-wrapper {
    display: none;
  }

  .search-section.expanded .search-wrapper {
    display: block;
    position: absolute;
    left: 16px;
    right: 16px;
    top: 100%;
    margin-top: 8px;
    z-index: 100;
  }

  .search-section.expanded {
    position: relative;
  }

  .toolbar-actions {
    gap: 8px;
  }

  .sort-select {
    padding: 8px 28px 8px 10px;
    font-size: 12px;
  }

  .view-toggle {
    padding: 3px;
  }

  .view-btn {
    width: 32px;
    height: 32px;
  }
}
</style>
