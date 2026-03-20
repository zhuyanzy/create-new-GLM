<script setup lang="ts">
import { ref } from 'vue'
import type { Asset } from '../types'

const props = defineProps<{
  asset: Asset
  viewMode: 'grid' | 'list'
}>()

const emit = defineEmits<{
  (e: 'toggleFavorite', id: number): void
  (e: 'download', asset: Asset): void
  (e: 'showDetail', asset: Asset): void
}>()

const isAnimating = ref(false)
const showActions = ref(false)

function handleFavorite() {
  isAnimating.value = true
  emit('toggleFavorite', props.asset.id)
  setTimeout(() => {
    isAnimating.value = false
  }, 500)
}

function handleDownload() {
  emit('download', props.asset)
}

function handleDetail() {
  emit('showDetail', props.asset)
}

const categoryLabels: Record<string, string> = {
  photography: '摄影',
  vector: '矢量图',
  video: '视频'
}
</script>

<template>
  <article
    class="asset-card"
    :class="[`view-${viewMode}`, { 'has-actions': showActions }]"
    @mouseenter="showActions = true"
    @mouseleave="showActions = false"
  >
    <div class="card-image-wrapper">
      <img
        :src="asset.imageUrl"
        :alt="asset.title"
        class="card-image"
        loading="lazy"
      />
      <div class="card-overlay">
        <div class="card-actions">
          <button class="action-btn detail-btn" @click="handleDetail" title="详情">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
          </button>
          <button class="action-btn download-btn" @click="handleDownload" title="下载">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </button>
          <button
            class="action-btn favorite-btn"
            :class="{ favorited: asset.isFavorite, animating: isAnimating }"
            @click="handleFavorite"
            title="收藏"
          >
            <svg viewBox="0 0 24 24" :fill="asset.isFavorite ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      </div>
      <span class="card-category">{{ categoryLabels[asset.category] }}</span>
    </div>
    
    <div class="card-content">
      <h3 class="card-title">{{ asset.title }}</h3>
      <div class="card-meta">
        <div class="card-tags">
          <span v-for="tag in asset.tags.slice(0, 3)" :key="tag" class="tag">
            {{ tag }}
          </span>
        </div>
        <div class="card-stats">
          <span class="likes" :class="{ liked: asset.isFavorite }">
            <svg class="heart-small" viewBox="0 0 24 24" :fill="asset.isFavorite ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            {{ asset.likes }}
          </span>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.asset-card {
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.asset-card:hover {
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  transform: translateY(-4px);
}

.card-image-wrapper {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.asset-card:hover .card-image {
  transform: scale(1.05);
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.6) 0%, transparent 50%);
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 20px;
}

.asset-card:hover .card-overlay {
  opacity: 1;
}

.card-actions {
  display: flex;
  gap: 12px;
  transform: translateY(20px);
  opacity: 0;
  transition: all 0.3s ease 0.1s;
}

.asset-card:hover .card-actions {
  transform: translateY(0);
  opacity: 1;
}

.action-btn {
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.95);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  backdrop-filter: blur(4px);
}

.action-btn:hover {
  transform: scale(1.1);
}

.action-btn svg {
  width: 20px;
  height: 20px;
  color: #374151;
}

.favorite-btn.favorited {
  background: #FF6B6B;
}

.favorite-btn.favorited svg {
  color: #ffffff;
}

.favorite-btn.animating {
  animation: bounce 0.5s ease;
}

@keyframes bounce {
  0%, 100% { transform: scale(1); }
  25% { transform: scale(1.3); }
  50% { transform: scale(0.9); }
  75% { transform: scale(1.15); }
}

.card-category {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  color: #4F46E5;
  backdrop-filter: blur(4px);
}

.card-content {
  padding: 16px;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 10px 0;
  line-height: 1.4;
}

.card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.card-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.tag {
  padding: 4px 10px;
  background: #f3f4f6;
  border-radius: 12px;
  font-size: 11px;
  color: #6b7280;
}

.card-stats {
  display: flex;
  align-items: center;
}

.likes {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #9ca3af;
}

.likes.liked {
  color: #FF6B6B;
}

.heart-small {
  width: 14px;
  height: 14px;
}

.asset-card.view-list {
  display: flex;
  flex-direction: row;
}

.asset-card.view-list .card-image-wrapper {
  width: 200px;
  flex-shrink: 0;
  aspect-ratio: auto;
  height: 150px;
}

.asset-card.view-list .card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.asset-card.view-list:hover {
  transform: translateX(4px);
}

@media (max-width: 768px) {
  .card-content {
    padding: 12px;
  }

  .card-title {
    font-size: 14px;
  }

  .tag {
    padding: 3px 8px;
    font-size: 10px;
  }

  .action-btn {
    width: 38px;
    height: 38px;
  }

  .action-btn svg {
    width: 18px;
    height: 18px;
  }

  .asset-card.view-list {
    flex-direction: column;
  }

  .asset-card.view-list .card-image-wrapper {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
  }
}
</style>
