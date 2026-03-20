import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Asset, Category, ViewMode, SortOption } from '../types'

export const useAssetStore = defineStore('assets', () => {
  const assets = ref<Asset[]>([
    {
      id: 1,
      title: '山间晨雾',
      category: 'photography',
      imageUrl: 'https://picsum.photos/seed/photo1/800/600',
      likes: 234,
      tags: ['风景', '自然', '山脉'],
      isFavorite: false
    },
    {
      id: 2,
      title: '城市夜景',
      category: 'photography',
      imageUrl: 'https://picsum.photos/seed/photo2/800/600',
      likes: 456,
      tags: ['城市', '夜景', '建筑'],
      isFavorite: true
    },
    {
      id: 3,
      title: '抽象几何图形',
      category: 'vector',
      imageUrl: 'https://picsum.photos/seed/vector1/800/600',
      likes: 189,
      tags: ['抽象', '几何', '现代'],
      isFavorite: false
    },
    {
      id: 4,
      title: '商务图标套装',
      category: 'vector',
      imageUrl: 'https://picsum.photos/seed/vector2/800/600',
      likes: 567,
      tags: ['图标', '商务', 'UI'],
      isFavorite: false
    },
    {
      id: 5,
      title: '海浪延时摄影',
      category: 'video',
      imageUrl: 'https://picsum.photos/seed/video1/800/600',
      likes: 892,
      tags: ['海洋', '延时', '自然'],
      isFavorite: true
    },
    {
      id: 6,
      title: '城市交通延时',
      category: 'video',
      imageUrl: 'https://picsum.photos/seed/video2/800/600',
      likes: 345,
      tags: ['城市', '交通', '延时'],
      isFavorite: false
    },
    {
      id: 7,
      title: '花卉微距',
      category: 'photography',
      imageUrl: 'https://picsum.photos/seed/photo3/800/600',
      likes: 678,
      tags: ['花卉', '微距', '自然'],
      isFavorite: false
    },
    {
      id: 8,
      title: '渐变背景集合',
      category: 'vector',
      imageUrl: 'https://picsum.photos/seed/vector3/800/600',
      likes: 423,
      tags: ['渐变', '背景', '色彩'],
      isFavorite: false
    },
    {
      id: 9,
      title: '日落海滩',
      category: 'photography',
      imageUrl: 'https://picsum.photos/seed/photo4/800/600',
      likes: 789,
      tags: ['日落', '海滩', '风景'],
      isFavorite: true
    },
    {
      id: 10,
      title: '星空延时',
      category: 'video',
      imageUrl: 'https://picsum.photos/seed/video3/800/600',
      likes: 1023,
      tags: ['星空', '延时', '夜晚'],
      isFavorite: false
    },
    {
      id: 11,
      title: '人物肖像',
      category: 'photography',
      imageUrl: 'https://picsum.photos/seed/photo5/800/600',
      likes: 534,
      tags: ['人物', '肖像', '艺术'],
      isFavorite: false
    },
    {
      id: 12,
      title: '3D图标设计',
      category: 'vector',
      imageUrl: 'https://picsum.photos/seed/vector4/800/600',
      likes: 678,
      tags: ['3D', '图标', '设计'],
      isFavorite: false
    }
  ])

  const searchQuery = ref('')
  const selectedCategory = ref<Category>('all')
  const viewMode = ref<ViewMode>('grid')
  const sortBy = ref<SortOption>('newest')

  const filteredAssets = computed(() => {
    let result = [...assets.value]

    if (selectedCategory.value !== 'all') {
      result = result.filter(asset => asset.category === selectedCategory.value)
    }

    if (searchQuery.value.trim()) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(asset =>
        asset.title.toLowerCase().includes(query) ||
        asset.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    switch (sortBy.value) {
      case 'popular':
        result.sort((a, b) => b.likes - a.likes)
        break
      case 'title':
        result.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'))
        break
      case 'newest':
      default:
        result.sort((a, b) => b.id - a.id)
    }

    return result
  })

  const favoriteAssets = computed(() => {
    return assets.value.filter(asset => asset.isFavorite)
  })

  const totalAssets = computed(() => assets.value.length)

  const categoryCounts = computed(() => {
    const counts: Record<string, number> = { all: 0, photography: 0, vector: 0, video: 0 }
    for (const asset of assets.value) {
      counts.all++
      counts[asset.category]++
    }
    return counts as Record<Category, number>
  })

  function toggleFavorite(id: number) {
    const asset = assets.value.find(a => a.id === id)
    if (asset) {
      asset.isFavorite = !asset.isFavorite
      if (asset.isFavorite) {
        asset.likes++
      } else {
        asset.likes--
      }
    }
  }

  function setSearchQuery(query: string) {
    searchQuery.value = query
  }

  function setCategory(category: Category) {
    selectedCategory.value = category
  }

  function setViewMode(mode: ViewMode) {
    viewMode.value = mode
  }

  function setSortBy(option: SortOption) {
    sortBy.value = option
  }

  return {
    assets,
    searchQuery,
    selectedCategory,
    viewMode,
    sortBy,
    filteredAssets,
    favoriteAssets,
    totalAssets,
    categoryCounts,
    toggleFavorite,
    setSearchQuery,
    setCategory,
    setViewMode,
    setSortBy
  }
})
