<script setup lang="ts">
import { ref } from 'vue'
import { useAssetStore } from './stores/assetStore'
import Sidebar from './components/Sidebar.vue'
import Toolbar from './components/Toolbar.vue'
import AssetCard from './components/AssetCard.vue'
import type { Asset } from './types'

const store = useAssetStore()
const selectedAsset = ref<Asset | null>(null)
const showDetailModal = ref(false)

function handleToggleFavorite(id: number) {
  store.toggleFavorite(id)
}

function handleDownload(asset: Asset) {
  const link = document.createElement('a')
  link.href = asset.imageUrl
  link.download = `${asset.title}.jpg`
  link.target = '_blank'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

function handleShowDetail(asset: Asset) {
  selectedAsset.value = asset
  showDetailModal.value = true
}

function closeDetailModal() {
  showDetailModal.value = false
  selectedAsset.value = null
}

const categoryLabels: Record<string, string> = {
  photography: '摄影',
  vector: '矢量图',
  video: '视频'
}
</script>

<template>
  <div class="app-container">
    <Sidebar />
    
    <main class="main-content">
      <Toolbar />
      
      <div class="assets-section">
        <div
          class="assets-grid"
          :class="{ 'list-view': store.viewMode === 'list' }"
        >
          <TransitionGroup name="asset">
            <AssetCard
              v-for="asset in store.filteredAssets"
              :key="asset.id"
              :asset="asset"
              :view-mode="store.viewMode"
              @toggle-favorite="handleToggleFavorite"
              @download="handleDownload"
              @show-detail="handleShowDetail"
            />
          </TransitionGroup>
        </div>
        
        <div v-if="store.filteredAssets.length === 0" class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3 class="empty-title">未找到匹配的素材</h3>
          <p class="empty-desc">尝试调整搜索关键词或筛选条件</p>
        </div>
      </div>
    </main>

    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showDetailModal && selectedAsset" class="modal-overlay" @click="closeDetailModal">
          <div class="modal-container" @click.stop>
            <button class="modal-close" @click="closeDetailModal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
            
            <div class="modal-content">
              <div class="modal-image-wrapper">
                <img :src="selectedAsset.imageUrl" :alt="selectedAsset.title" class="modal-image" />
              </div>
              
              <div class="modal-info">
                <span class="modal-category">{{ categoryLabels[selectedAsset.category] }}</span>
                <h2 class="modal-title">{{ selectedAsset.title }}</h2>
                
                <div class="modal-tags">
                  <span v-for="tag in selectedAsset.tags" :key="tag" class="modal-tag">
                    {{ tag }}
                  </span>
                </div>
                
                <div class="modal-stats">
                  <div class="stat-item">
                    <svg class="stat-icon" viewBox="0 0 24 24" :fill="selectedAsset.isFavorite ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                    <span>{{ selectedAsset.likes }} 喜欢</span>
                  </div>
                </div>
                
                <div class="modal-actions">
                  <button class="modal-btn primary" @click="handleDownload(selectedAsset)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    下载素材
                  </button>
                  <button 
                    class="modal-btn" 
                    :class="{ favorited: selectedAsset.isFavorite }"
                    @click="handleToggleFavorite(selectedAsset.id)"
                  >
                    <svg viewBox="0 0 24 24" :fill="selectedAsset.isFavorite ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                    {{ selectedAsset.isFavorite ? '已收藏' : '收藏' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: #f8f9fa;
  color: #1f2937;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app-container {
  display: flex;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  margin-left: 260px;
  min-height: 100vh;
}

.assets-section {
  padding: 24px;
}

.assets-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

.assets-grid.list-view {
  grid-template-columns: 1fr;
  gap: 16px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  text-align: center;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 24px;
}

.empty-title {
  font-size: 20px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
}

.empty-desc {
  font-size: 14px;
  color: #9ca3af;
}

.asset-enter-active,
.asset-leave-active {
  transition: all 0.3s ease;
}

.asset-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.asset-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
  }

  .assets-section {
    padding: 16px;
  }

  .assets-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 12px;
  }
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-container {
  background: #ffffff;
  border-radius: 20px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  position: relative;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

.modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: all 0.2s ease;
}

.modal-close:hover {
  background: #ffffff;
  transform: scale(1.1);
}

.modal-close svg {
  width: 20px;
  height: 20px;
  color: #374151;
}

.modal-content {
  display: flex;
  flex-direction: column;
}

.modal-image-wrapper {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.modal-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-info {
  padding: 24px;
}

.modal-category {
  display: inline-block;
  padding: 6px 14px;
  background: linear-gradient(135deg, #4F46E5 0%, #6366f1 100%);
  color: #ffffff;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 12px;
}

.modal-title {
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 16px;
}

.modal-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.modal-tag {
  padding: 6px 14px;
  background: #f3f4f6;
  border-radius: 16px;
  font-size: 13px;
  color: #6b7280;
}

.modal-stats {
  margin-bottom: 24px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #6b7280;
}

.stat-icon {
  width: 18px;
  height: 18px;
  color: #FF6B6B;
}

.modal-actions {
  display: flex;
  gap: 12px;
}

.modal-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #ffffff;
  color: #374151;
}

.modal-btn:hover {
  border-color: #4F46E5;
  color: #4F46E5;
}

.modal-btn svg {
  width: 18px;
  height: 18px;
}

.modal-btn.primary {
  background: linear-gradient(135deg, #4F46E5 0%, #6366f1 100%);
  border: none;
  color: #ffffff;
}

.modal-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.4);
}

.modal-btn.favorited {
  background: #FF6B6B;
  border-color: #FF6B6B;
  color: #ffffff;
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.9) translateY(20px);
}

@media (max-width: 768px) {
  .modal-container {
    max-height: 85vh;
    border-radius: 16px;
  }

  .modal-image-wrapper {
    aspect-ratio: 4 / 3;
  }

  .modal-info {
    padding: 16px;
  }

  .modal-title {
    font-size: 18px;
  }

  .modal-actions {
    flex-direction: column;
  }

  .modal-btn {
    width: 100%;
  }
}
</style>
