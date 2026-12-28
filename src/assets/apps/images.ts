import type { ImageMetadata } from 'astro'
import type { AppId } from '../../data/apps'

const files = import.meta.glob<{ default: ImageMetadata }>('./*.{png,jpg}', { eager: true })

const pick = (name: string): ImageMetadata => {
  const file = files[`./${name}`]
  if (!file) throw new Error(`画像がありません: ${name}`)
  return file.default
}

export const iconOf = (id: AppId): ImageMetadata => pick(`${id}.jpg`)
export const screenOf = (id: AppId): ImageMetadata => pick(`${id}-screen.png`)
