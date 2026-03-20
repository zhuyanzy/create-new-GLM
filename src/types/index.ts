export interface Asset {
  id: number
  title: string
  category: 'photography' | 'vector' | 'video'
  imageUrl: string
  likes: number
  tags: string[]
  isFavorite: boolean
}

export type Category = 'all' | 'photography' | 'vector' | 'video'

export type ViewMode = 'grid' | 'list'

export type SortOption = 'newest' | 'popular' | 'title'
