import { vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

import {useUploadVideoStore} from '@vue3/store/module/upload-video-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import uploadVideoService from '@vue3/api/upload-video-service'
import {signedUrlInfo} from '@vue3/store/module/upload-video-store'

setActivePinia(createPinia())

vi.mock('@vue3/api/upload-video-service', () => {
  return {
    default: {
      getVideoConfigurations: vi.fn(({requestBody}, successCB, errorCB) => {
        successCB({
          body: {
            value: {
              "MAX_DURATION": 30,
              "MAX_FILE_SIZE": 31457280,
              "MIN_DURATION": 10,
              "TYPE": "video/mp4",
              "VIDEO_HEIGHT": 1280,
              "VIDEO_WIDTH": 1280
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      getVideoUploadUrl: vi.fn(({requestBody}, successCB, errorCB) => {
        successCB({
          data: {
            value: {
              videoSignedUrl: 'https://storage.googleapis.com/.....',
              videoId: "62c46572e4b00b84e4a50a52",
              videoUploadUrl: '/blibli-reels-source-bucket/raw/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/Converse-Jogger-Pants-Styling-ASMR.mp4',
              imageSignedUrl: 'https://storage.googleapis.com/.....',
              imageUploadUrl: '/blibli-reels-image-bucket/video/HUA-60027/raw/62c46572e4b00b84e4a50a52/Converse-Jogger-Pants-Styling-ASMR.mp4',
              expiresAt: 1745766269000
            }
          }
        })
        errorCB({ body: { errorMessage: 'error' } })
      })  
    }
  }
})

describe('upload-video.js', () => {
  let videoStore
  let commonStore
  let mockVm

  beforeEach(() => {
    videoStore = useUploadVideoStore()
    commonStore = useCommonStore()
    mockVm = { $t: vi.fn() }
  })

  it('should handle successful configuration fetch', () => {
    expect(videoStore.getUploadVideoConfigurations({requestBody: {}, vm: mockVm})).toBeUndefined()
  })
  it('should handle successful configuration fetch', () => {
    uploadVideoService.getVideoConfigurations = vi.fn(({requestBody}, successCB, errorCB) => {
      successCB({
        body: {
          configurations: null
        }
      })
      errorCB({ body: { errorMessage: 'some error' } })
    })
    expect(videoStore.getUploadVideoConfigurations({requestBody: {}, vm: mockVm})).toBeUndefined()
  })
  it('getVideoUploadUrl', () => {
    signedUrlInfo = {}
    expect(videoStore.getVideoUploadUrl({requestBody: {videoName: 'test'}, vm: mockVm, successCB: vi.fn()})).toBeUndefined()
  })
})
