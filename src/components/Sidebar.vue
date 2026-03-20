<script setup lang="ts">
import { useAssetStore } from '../stores/assetStore'
import type { Category } from '../types'

const store = useAssetStore()

const categories: { key: Category; label: string; icon: string }[] = [
  { key: 'all', label: '全部', icon: '📦' },
  { key: 'photography', label: '摄影', icon: '📷' },
  { key: 'vector', label: '矢量图', icon: '🎨' },
  { key: 'video', label: '视频片段', icon: '🎬' }
]

function selectCategory(category: Category) {
  store.setCategory(category)
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <h1 class="logo">
        <span class="logo-icon">🖼️</span>
        创意素材库
      </h1>
    </div>
    
    <nav class="nav-menu">
      <div class="nav-section">
        <h3 class="nav-title">分类</h3>
        <ul class="nav-list">
          <li
            v-for="cat in categories"
            :key="cat.key"
            class="nav-item"
            :class="{ active: store.selectedCategory === cat.key }"
            @click="selectCategory(cat.key)"
          >
            <span class="nav-icon">{{ cat.icon }}</span>
            <span class="nav-label">{{ cat.label }}</span>
            <span class="nav-count">{{ store.categoryCounts[cat.key] }}</span>
          </li>
        </ul>
      </div>
      
      <div class="nav-section">
        <h3 class="nav-title">收藏夹</h3>
        <div class="favorites-preview">
          <div class="favorites-count">
            <span class="heart-icon">❤️</span>
            <span>{{ store.favoriteAssets.length }} 个收藏</span>
          </div>
        </div>
      </div>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 260px;
  height: 100vh;
  background: #ffffff;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100;
}

.sidebar-header {
  padding: 24px 20px;
  border-bottom: 1px solid #e5e7eb;
}

.logo {
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
}

.logo-icon {
  font-size: 24px;
}

.nav-menu {
  flex: 1;
  padding: 16px 12px;
  overflow-y: auto;
}

.nav-section {
  margin-bottom: 24px;
}

.nav-title {
  font-size: 12px;
  font-weight: 600;
  color: #9ca3af;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0 12px;
  margin: 0 0 8px 0;
}

.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: 4px;
  position: relative;
}

.nav-item:hover {
  background: #f3f4f6;
}

.nav-item.active {
  background: linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(79, 70, 229, 0.05) 100%);
}

.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 24px;
  background: #4F46E5;
  border-radius: 0 4px 4px 0;
}

.nav-item.active .nav-label {
  color: #4F46E5;
  font-weight: 600;
}

.nav-icon {
  font-size: 18px;
  margin-right: 12px;
}

.nav-label {
  flex: 1;
  font-size: 14px;
  color: #374151;
}

.nav-count {
  font-size: 12px;
  color: #9ca3af;
  background: #f3f4f6;
  padding: 2px 8px;
  border-radius: 10px;
}

.nav-item.active .nav-count {
  background: rgba(79, 70, 229, 0.15);
  color: #4F46E5;
}

.favorites-preview {
  padding: 12px 16px;
}

.favorites-count {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #6b7280;
}

.heart-icon {
  font-size: 16px;
}

@media (max-width: 768px) {
  .sidebar {
    display: none;
  }
}
</style>
