// Unit tests for image-types.js
import { describe, it, expect } from 'vitest'
import { mimeToExt, defaultAllowedImageTypes, extToMime } from '@vue3/app-constants/image-types.js'

describe('mimeToExt mapping', () => {
  it('should map image/jpeg to jpg', () => {
    expect(mimeToExt['image/jpeg']).toBe('jpg')
  })
  it('should map image/jpg to jpg', () => {
    expect(mimeToExt['image/jpg']).toBe('jpg')
  })
  it('should map image/png to png', () => {
    expect(mimeToExt['image/png']).toBe('png')
  })
  it('should map image/webp to webp', () => {
    expect(mimeToExt['image/webp']).toBe('webp')
  })
  it('should map image/gif to gif', () => {
    expect(mimeToExt['image/gif']).toBe('gif')
  })
  it('should return undefined for unknown mime type', () => {
    expect(mimeToExt['image/bmp']).toBeUndefined()
  })
})

describe('defaultAllowedImageTypes', () => {
  it('should include all default allowed image MIME types', () => {
    expect(defaultAllowedImageTypes).toEqual([
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
      'image/gif',
    ])
  })
  it('should not include non-image types', () => {
    expect(defaultAllowedImageTypes.includes('image/bmp')).toBe(false)
  })
})

describe('extToMime mapping', () => {
  it('should map .jpg to image/jpeg', () => {
    expect(extToMime['.jpg']).toBe('image/jpeg')
  })
  it('should map .jpeg to image/jpeg', () => {
    expect(extToMime['.jpeg']).toBe('image/jpeg')
  })
  it('should map .png to image/png', () => {
    expect(extToMime['.png']).toBe('image/png')
  })
  it('should map .webp to image/webp', () => {
    expect(extToMime['.webp']).toBe('image/webp')
  })
  it('should map .gif to image/gif', () => {
    expect(extToMime['.gif']).toBe('image/gif')
  })
  it('should return undefined for unknown extension', () => {
    expect(extToMime['.bmp']).toBeUndefined()
  })
})

