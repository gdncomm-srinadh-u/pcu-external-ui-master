import { shallowMount } from '@blibli/migration-vue-test-utils'
import {useCommonStore} from '@vue3/store/module/common-store'
import { vitest, expect, vi } from 'vitest'
import CommonImagesView from '@vue3/components/RA-Product/js/common-images-view.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import apiMock from '@vue3/api-mock/product-detail-mock.js'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

setActivePinia(createPinia())

let productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
productDetailStore().mutateItemSkuDetail(productDetail)

describe('CommonImagesView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(CommonImagesView, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('getImageUrl', () => {
    expect(component.vm.getImageUrl({locationPath: '/106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg'}))
      .toEqual('/wcsstore/Indraprastha/images/catalog/full//106/MTA-0897945/puma_vendor_update_check_prod4_full05_qstthjs4.jpg')
  })
  it('getYouTubeUrl with watch video', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'allowYoutubeShorts': true
    }
    component.vm.getYouTubeUrl('https://www.youtube.com/watch?v=JTnVJRqMzaE')
    expect(component.vm.validUrlForPreview).toEqual('https://www.youtube.com/embed/JTnVJRqMzaE?playlist=JTnVJRqMzaE&loop=1')
  })
  it('getYouTubeUrl with watch video for shorts', () => {
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'allowYoutubeShorts': true
    }
    component.vm.getYouTubeUrl('https://www.youtube.com/shorts/-2DvWn6wUFc')
    expect(component.vm.validUrlForPreview).toEqual('https://www.youtube.com/embed/-2DvWn6wUFc?playlist=-2DvWn6wUFc&loop=1')
  })
  it('getYouTubeUrl with embed video', () => {
    component.vm.getYouTubeUrl('https://www.youtube.com/embed/JTnVJRqMzaE')
    expect(component.vm.validUrlForPreview).toEqual('https://www.youtube.com/embed/JTnVJRqMzaE?playlist=JTnVJRqMzaE&loop=1')
  })
  it('getYouTubeUrl', () => {
    component.vm.validUrlForPreview = null
    component.vm.getYouTubeUrl('abc')
    expect(component.vm.validUrlForPreview).toEqual(null)
  })
  it('getVideoThumbnailUrl', () => {
    expect(component.vm.getVideoThumbnailUrl('somename.png')).toEqual('somename.png')
  })
  it('getVideoUrl', () => {
    expect(component.vm.getVideoThumbnailUrl('somename.mp4')).toEqual('somename.mp4')
  })
  it('toggleVideoPreviewPopup', () => {
    component.vm.toggleVideoPreviewPopup()
    expect(component.vm.isVideoPreviewPopup).toBeTruthy()
  })
})
