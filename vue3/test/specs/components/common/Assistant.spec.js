import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import Assistant from '@vue3/components/common/js/assistant.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import i18n from '@vue3/i18n'

setActivePinia(createPinia())

global.window.dataLayer = []
describe('Assistant', () => {
  let component
  beforeEach(() => {
    component = shallowMount(Assistant, {
      mocks: {
        $t: vi.fn()
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('imageDisplay', () => {
    component.vm.imageDisplay()
    expect(component.vm.showImage).toEqual(true)
  })

  it('computed limiter', () => {
    component.vm.pageNumberValidator = 0
    const commonStore = useCommonStore()
    commonStore.pageNumber = 1
    commonStore.pagesNames = 'search-prd'
    expect(component.vm.limiter).toEqual(2)
  })
  it('computed limiter', () => {
    component.vm.pageNumberValidator = 1
    const commonStore = useCommonStore()
    commonStore.pageNumber = 0
    commonStore.pagesNames = 'flow1'
    expect(component.vm.limiter).toEqual(2)
  })
  it('computed limiter if or case', () => {
    component.vm.pageNamevalidator = 'something'
    component.vm.pageNumberValidator = 1
    const commonStore = useCommonStore()
    commonStore.pageNumber = 1
    commonStore.pagesNames = 'flow1'
    expect(component.vm.limiter).toEqual(0)
  })
  it('computed limiter all equal else case', () => {
    const commonStore = useCommonStore()
    component.vm.pageNamevalidator = 'flow1'
    commonStore.pagesNames = 'flow1'
    component.vm.pageNumberValidator = 1
    commonStore.pageNumber = 1
    expect(component.vm.limiter).toEqual(3)
  })
  

  it('computed assistantMessage 1', () => {
    const commonStore = useCommonStore()
    commonStore.pageNumber = 1
    commonStore.pagesNames = 'search-prd'
    var userData = {
      mode: {
        name: 'ABC'
      }
    }
    i18n.global.locale.value = 'en'
    useCommonStore().mutateUserDetails(userData)
    expect(component.vm.assistantMessage).toEqual('Creating a new product only takes 3 easy steps! One, fill in the main information for the product you want to sell')
  })
  it('computed assistantMessage 2', () => {
    const commonStore = useCommonStore()
    commonStore.pageNumber = 1
    commonStore.pagesNames = 'search-prd'
    const userData = {
      mode: {
        name: 'ABC'
      }
    }
    i18n.global.locale.value = 'id'
    commonStore.userDetails = userData
    expect(component.vm.assistantMessage).toEqual('Hello ABC! Marcia siap membantu Anda mengunggah produk di MTA.Panggil Marcia kapan pun Anda butuh bantuan dengan menggeser tombol Panduan di bawah ini ya!')
  })
  it('computed assistantMessage 4', () => {
    const commonStore = useCommonStore()
    commonStore.pageNumber = 1
    commonStore.pagesNames = 'search-prd'
    const userData = {
      mode: {
        name: 'ABC'
      }
    }
    i18n.global.locale.value = 'en'
    commonStore.userDetails = userData
    expect(component.vm.assistantMessage).toEqual('Hello ABC! My name is Marcia, I m ready to guide you through product upload in MTA. You can reach me anytime by turning on/off the toggle below!')
  })
  it('computed assistantMessage 3', () => {
    component.vm.messageWithoutMerchantName = ''
    const commonStore = useCommonStore()
    commonStore.pageNumber = 1
    commonStore.pagesNames = 'flow1'
    i18n.global.locale.value = 'id'
    expect(component.vm.assistantMessage).toEqual('Hello ABC! Marcia siap membantu Anda mengunggah produk di MTA.Panggil Marcia kapan pun Anda butuh bantuan dengan menggeser tombol Panduan di bawah ini ya!')
  })
  it('computed assistantMessage 5', () => {
    component.vm.messageWithoutMerchantName = ''
    const commonStore = useCommonStore()
    commonStore.pageNumber = 1
    commonStore.pagesNames = 'flow1'
    i18n.global.locale.value = 'id'
    expect(component.vm.assistantMessage).toEqual('Membuat produk baru hanya memerlukan 3 langkah mudah lho! Pertama, isilah informasi utama produk yang ingin Anda jual')
  })
  it('goToBackStep', () => {
    expect(component.vm.goToBackStep()).toBeUndefined()
  })
  it('closeTooltip if case', () => {
    component.vm.activeStep = 1
    expect(component.vm.closeTooltip()).toBeUndefined()
  })
  it('closeTooltip if case or', () => {
    component.vm.activeStep = 2
    component.vm.totalStep = 3
    expect(component.vm.closeTooltip()).toBeUndefined()
  })
  it('closeTooltip else case', () => {
    component.vm.activeStep = 3
    component.vm.totalStep = 3
    expect(component.vm.closeTooltip()).toBeUndefined()
  })
})
