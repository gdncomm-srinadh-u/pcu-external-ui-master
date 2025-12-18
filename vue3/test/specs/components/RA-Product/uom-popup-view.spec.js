import { shallowMount } from '@blibli/migration-vue-test-utils'
import UomPopupView from '@vue3/components/RA-Product/js/uom-popup-view.js'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

describe('UomPopupView', () => {
  let component
  beforeEach(() => {    
    component = shallowMount(UomPopupView, {
      propsData: {
        uomData: [{
          "uomCode": "ZC1",
          "uomType": "Base",
          "length": 5,
          "width": 5,
          "height": 5,
          "weight": 10,
          "conversion": 1,
          "upcEanList": [
              "388394839411",
              "388394839411",
              "388394839411"
          ]
        }]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeUomPopupView', () => {
    component.vm.closeUomPopupView()
    expect(component.emitted('close-uom-popup-view')).toBeTruthy()
  })
  it('getUomDisplayName', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({uomType: "{\"pcs\":{\"uomCode\":\"pcs\",\"uomName\":\"Pieces\",\"displayNameEn\":\"Pieces (pcs)\",\"displayName\":\"Pieces (pcs)\"},\"ltr\":{\"uomCode\":\"ltr\",\"uomName\":\"Liter\",\"displayNameEn\":\"Liter (ltr)\",\"displayName\":\"Liter (ltr)\"},\"kg\":{\"uomCode\":\"kg\",\"uomName\":\"Kilogram\",\"displayNameEn\":\"Kilogram (kg)\",\"displayName\":\"Kilogram (kg)\"}}"})
    commonStore.mutateLanguageKey('en')
    expect(component.vm.getUomDisplayName('pcs')).toBe('Pieces (pcs)')
  })
  it('getUomDisplayName else', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({uomType: "{\"pcs\":{\"uomCode\":\"pcs\",\"uomName\":\"Pieces\",\"displayNameEn\":\"Pieces (pcs)\",\"displayName\":\"Pieces (pcs)\"},\"ltr\":{\"uomCode\":\"ltr\",\"uomName\":\"Liter\",\"displayNameEn\":\"Liter (ltr)\",\"displayName\":\"Liter (ltr)\"},\"kg\":{\"uomCode\":\"kg\",\"uomName\":\"Kilogram\",\"displayNameEn\":\"Kilogram (kg)\",\"displayName\":\"Kilogram (kg)\"}}"})
    commonStore.mutateLanguageKey('en')
    expect(component.vm.getUomDisplayName('pcss')).toBeUndefined()
  })
  it('getUomDisplayName id', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({uomType: "{\"pcs\":{\"uomCode\":\"pcs\",\"uomName\":\"Pieces\",\"displayNameEn\":\"Pieces (pcs)\",\"displayName\":\"Pieces (pcs)\"},\"ltr\":{\"uomCode\":\"ltr\",\"uomName\":\"Liter\",\"displayNameEn\":\"Liter (ltr)\",\"displayName\":\"Liter (ltr)\"},\"kg\":{\"uomCode\":\"kg\",\"uomName\":\"Kilogram\",\"displayNameEn\":\"Kilogram (kg)\",\"displayName\":\"Kilogram (kg)\"}}"})
    commonStore.mutateLanguageKey('id')
    expect(component.vm.getUomDisplayName('pcs')).toBe('Pieces (pcs)')
  })
  it('getUomDisplayName en', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({uomType: "{\"pcs\":{\"uomCode\":\"pcs\",\"uomName\":\"Pieces\",\"displayNameEnn\":\"Pieces (pcs)\",\"displayName\":\"Pieces (pcs)\"},\"ltr\":{\"uomCode\":\"ltr\",\"uomName\":\"Liter\",\"displayNameEn\":\"Liter (ltr)\",\"displayName\":\"Liter (ltr)\"},\"kg\":{\"uomCode\":\"kg\",\"uomName\":\"Kilogram\",\"displayNameEn\":\"Kilogram (kg)\",\"displayName\":\"Kilogram (kg)\"}}"})
    commonStore.mutateLanguageKey('en')
    expect(component.vm.getUomDisplayName('pcs')).toBe('Pieces (pcs)')
  })
})
