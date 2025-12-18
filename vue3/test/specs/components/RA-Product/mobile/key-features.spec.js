import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import KeyFeatures from '@vue3/components/RA-Product/js/mobile/key-features.js'
import validationObj from '@vue3/app-constants/validation-object'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import { JSDOM } from 'jsdom'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

setActivePinia(createPinia())

const dom = new JSDOM()
global.document = dom.window.document
const switches = {
  restrictedKeyword: 'alcohol,guns'
}
const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = switches
document.body.innerHTML = `
<textarea id="usp" name="usp" placeholder="Contoh:
- Layar Retina 10,2 inci dengan detail yang mengagumkan dan warna yang hidup
- iPadOS dilengkapi multitasking yang intuitif, layar Home baru, dan penelusuran kelas desktop untuk menjadikan penggunaan iPad lebih andal, menyenangkan, dan produktif
- Anda bisa mendapatkan kekuatan baterai hingga 10 jam sehingga bisa digunakan sepanjang hari" class="textarea__container_element">• abc
• </textarea>`
const mockBtnFirst = document.getElementById('usp')
mockBtnFirst.focus()
global.window.dataLayer = []

document.getElementById = () => {
  return {
    style: {
      height: ''
    }
  }
}
flow1Store().mutateValidationObj(validationObj)
flow1Store().mutateUndoOption({show: false, clicked: true})

describe('ProductDetails', () => {
  let component
  beforeEach(() => {
    component = shallowMount(KeyFeatures, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        isNeedCorrection: true,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['ATR_101'],
          merchantModifiedFields: []
        }
      },
      i18n,
      mocks: {
        $router: [],
        $route: {
          query: {productName: 'apple'},
          params: {
            productSku: ''
          }
        },
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('init', () => {
    component.vm.mobileValidator.usp = {
      value: 'USP value'
    }
    component.vm.$refs = {
      usp: {
        value: ''
      }
    }
    component.vm.init()
    expect(component.vm.$refs.usp.value).toEqual('USP value')
  })
  it('onPasteUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: '• abc'
        }
      }
    }
    let evt = {
      clipboardData: {
        getData: () => {
          return '• bhjbhjbn kx'
        }
      },
      preventDefault: vi.fn()
    }
    component.vm.onPasteUspField(evt)
    expect(component.vm.$refs.usp.BliField.value).toEqual('•  abc')
  })
  it('onPasteUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: ''
        }
      }
    }
    let evt = {
      clipboardData: {
        getData: () => {
          return 'bhjbhjbn kx'
        }
      },
      preventDefault: vi.fn()
    }
    component.vm.onPasteUspField(evt)
    expect(component.vm.$refs.usp.BliField.value).toEqual('• ')
  })
  it('keyUpUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: 'abc'
        }
      }
    }
    const event = {
      keyCode: 13,
      target: {
        selectionStart: 7,
        selectionEnd: 7,
        value: 'abcdefg•hijkl'
      }
    }
    component.vm.keyUpUspField(event)
    expect(component.vm.$refs.usp.BliField.value).toEqual('abc')
  })
  it('validateData of usp', () => {
    component.vm.mobileValidator.description = {
      isValid: true,
      name: 'usp',
      validationFun: 'isEmpty',
      value: 'apples'
    }
    component.vm.validateData('usp')
    expect(component.vm.mobileValidator.usp).toBeTruthy()
  })
  it('focusUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: ''
        }
      }
    }
    component.vm.focusUspField()
    expect(component.vm.$refs.usp.BliField.value).toEqual('• ')
  })
  it('focusUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: 'abc'
        }
      }
    }
    component.vm.focusUspField()
    expect(component.vm.$refs.usp.BliField.value).toEqual('abc')
  })
  it('blurUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: '• '
        }
      }
    }
    component.vm.blurUspField()
    expect(component.vm.$refs.usp.BliField.value).toEqual('')
  })
  it('blurUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: 'abc'
        }
      }
    }
    component.vm.blurUspField()
    expect(component.vm.$refs.usp.BliField.value).toEqual('• abc')
  })
  it('keyUpUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: 'abc'
        }
      }
    }
    const event = {
      keyCode: 13,
      target: {
        selectionStart: 7,
        selectionEnd: 7,
        value: 'abc'
      }
    }
    component.vm.keyUpUspField(event)
    expect(component.vm.$refs.usp.BliField.value).toEqual('abc')
  })
  it('keyUpUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: ''
        }
      }
    }
    const event = {
      keyCode: 13,
      target: {
        selectionStart: 0,
        selectionEnd: 0,
        value: ''
      }
    }
    component.vm.keyUpUspField(event)
    expect(component.vm.$refs.usp.BliField.value).toEqual('• ')
  })
  it('keyUpUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: ''
        }
      }
    }
    const event = {
      which: 13,
      target: {
        selectionStart: 0,
        selectionEnd: 0,
        value: ''
      },
      setRangeText: vi.fn()
    }
    component.vm.keyUpUspField(event)
    expect(component.vm.$refs.usp.BliField.value).toEqual('• ')
  })
  it('keyUpUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: '• abc • def'
        }
      }
    }
    const event = {
      which: 13,
      target: {
        selectionStart: 7,
        selectionEnd: 7,
        value: '• abc • def'
      }
    }
    component.vm.keyUpUspField(event)
    expect(component.vm.$refs.usp.BliField.value).toEqual('• abc • def')
  })
  it('keyUpUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: '• abc'
        }
      }
    }
    const event = {
      keyCode: 12,
      target: {
        selectionStart: 2,
        selectionEnd: 2,
        value: '• abc'
      }
    }
    component.vm.keyUpUspField(event)
    expect(component.vm.$refs.usp.BliField.value).toEqual('• abc')
  })
  it('keyUpUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: 'abc',
        },
        target: {
          selectionStart: 2,
          selectionEnd: 2,
          value: 'abc'
        }
      }
    }
    const event = {
      keyCode: 12
    }
    component.vm.mobileValidator.usp.value = '• abc'
    component.vm.keyUpUspField(event)
    expect(component.vm.$refs.usp.BliField.value).toEqual('abc')
  })
  it('keyUpUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: 'Kemampuan Kamera yang Terkesan Professional Samsung S10 Lite kini telah resmi menjadi daftar nama baru series Samsung Galaxy S10. Hadirnya Samsung Galaxy S10 Lite menandai upaya untuk memperluas pengalaman smartphone kelas flagship dengan performa yang tak cepat. Yang menarik dari Samsung S10 Lite yaitu memiliki kemampuan Super Steady Camera IOS. Dimana, fitur ini sangat cocok untuk Anda yang mendambakan pengambilan gambar dengan hasil yang menakjubkan. Bahkan, pengambilan gambar'
        }
      }
    }
    const event = {
      keyCode: 13,
      target: {
        selectionStart: 10,
        selectionEnd: 10,
        value: '• abc • def'
      }
    }
    component.vm.keyUpUspField(event)
    expect(component.vm.$refs.usp.BliField.value).toEqual('Kemampuan Kamera yang Terkesan Professional Samsung S10 Lite kini telah resmi menjadi daftar nama baru series Samsung Galaxy S10. Hadirnya Samsung Galaxy S10 Lite menandai upaya untuk memperluas pengalaman smartphone kelas flagship dengan performa yang tak cepat. Yang menarik dari Samsung S10 Lite yaitu memiliki kemampuan Super Steady Camera IOS. Dimana, fitur ini sangat cocok untuk Anda yang mendambakan pengambilan gambar dengan hasil yang menakjubkan. Bahkan, pengambilan gambar')
  })
  it('checkUspLength', () => {
    component.vm.mobileValidator.usp.value = '• abc'
    expect(component.vm.checkUspLength('usp')).toEqual(3)
  })
  it('checkUspLength', () => {
    component.vm.mobileValidator.usp.value = 'abc'
    expect(component.vm.checkUspLength('productName')).toEqual(3)
  })
  it('checkUspLength', () => {
    component.vm.mobileValidator.usp.value = 'Kemampuan Kamera yang Terkesan Professional Samsung S10 Lite kini telah resmi menjadi daftar nama baru series Samsung Galaxy S10. Hadirnya Samsung Galaxy S10 Lite menandai upaya untuk memperluas pengalaman smartphone kelas flagship dengan performa yang tak cepat. Yang menarik dari Samsung S10 Lite yaitu memiliki kemampuan Super Steady Camera IOS. Dimana, fitur ini sangat cocok untuk Anda yang mendambakan pengambilan gambar dengan hasil yang menakjubkan. Bahkan, pengambilan gambar'
    expect(component.vm.checkUspLength('usp')).toEqual(484)
  })
  it('isNeedRevision', () => {
    expect(component.vm.isNeedRevision('ATR_101')).toBeTruthy()
  })
  it('isRevised', () => {
    expect(component.vm.isRevised('ATR_101')).toBeFalsy()
  })
  it('madeCorrectionToFields with isNeedCorrection as false', () => {
    component = shallowMount(KeyFeatures, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['ATR_101'],
          merchantModifiedFields: []
        }
      }
    })
    expect(component.vm.madeCorrectionToFields('ATR_101')).toBeUndefined()
  })
  it('madeCorrectionToFields with isNeedCorrection as true', () => {
    expect(component.vm.madeCorrectionToFields('ATR_101')).toBeUndefined()
  })
  it('goToPreviousPage', () => {
    component.vm.isDlsDialogBoxOpen = true
    expect(component.vm.goToPreviousPage()).toBeUndefined()
  })
  it('closeDialogBox confirm action', () => {
    component.vm.closeDialogBox({type: 'confirm'})
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('closeDialogBox cancel action', () => {
    component.vm.closeDialogBox({type: 'cancel'})
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('saveKeyFeatures', () => {
    component.vm.mobileValidator.usp = {
      value: 'Kemampuan Kamera yang Terkesan Professional Samsung S10 Lite kini telah resmi menjadi daftar nama baru series Samsung Galaxy S10. Hadirnya Samsung Galaxy S10 Lite menandai upaya untuk memperluas pengalaman smartphone kelas flagship dengan performa yang tak cepat. Yang menarik dari Samsung S10 Lite yaitu memiliki kemampuan Super Steady Camera IOS. Dimana, fitur ini sangat cocok untuk Anda yang mendambakan pengambilan gambar dengan hasil yang menakjubkan. Bahkan, pengambilan gambar',
      isValid: false
    }
    component.vm.$refs = {
      usp: {
        BliField: {
          value: 'Kemampuan Kamera yang Terkesan Professional Samsung S10 Lite kini telah resmi menjadi daftar nama baru series Samsung Galaxy S10. Hadirnya Samsung Galaxy S10 Lite menandai upaya untuk memperluas pengalaman smartphone kelas flagship dengan performa yang tak cepat. Yang menarik dari Samsung S10 Lite yaitu memiliki kemampuan Super Steady Camera IOS. Dimana, fitur ini sangat cocok untuk Anda yang mendambakan pengambilan gambar dengan hasil yang menakjubkan. Bahkan, pengambilan gambar'
        }
      }
    }
    expect(component.vm.saveKeyFeatures()).toBeUndefined()
  })
  it('saveKeyFeatures', () => {
    component.vm.mobileValidator.usp = {
      value: 'USP value',
      isValid: true
    }
    expect(component.vm.saveKeyFeatures()).toBeUndefined()
  })
  it('typeInTextarea', () => {
    expect(component.vm.typeInTextarea()).toBeUndefined()
  })
  it('resize', () => {
    component.vm.$refs = {
      usp: {
        style: {
          height: ''
        }
      }
    }
    component.vm.resize()
    expect(component.vm.$refs.usp.style.height).toEqual('undefinedpx')
  })
})
