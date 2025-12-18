import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductDetails from '@vue3/components/RA-Product/js/product-details.js'
import validationObj from '@vue3/app-constants/validation-object'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import { JSDOM } from 'jsdom'
import VueScript2 from 'vue-script2'
import commonActions from '@vue3/utils/common-actions'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import { productOptimisationStore } from '@vue3/store/module/product-optimisation-store'
import productDetailSectionService from '@vue3/utils/RA-Utils/product-detail-section-service'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'

vi.mock('@vue3/utils/product-field-tracker.js', () => ({
  default: {
    trackFieldBlur: vi.fn()
  }
}))

vi.mock('@vue3/api/product-optimisation-service', () => {
  return {
    default: {
      updateSuggestionFeedbackData: vi.fn((payload, successCB, errorCB) => {
        successCB({
          body: {
            'success': true,
            'requestId': 'sachin.sekhar@gdn-commerce.com--7682898958314947255'
          }
        })
      })
    }
  }
})

setActivePinia(createPinia())

const dom = new JSDOM()
global.document = dom.window.document
global.window = dom.window
global.window = {
  tinyMCE: {
    execCommand: vi.fn()
  },
  applicationConfig: {
    tinymceApiKey: 'tinymce-api-key'
  },
  getComputedStyle: (element) => ({
    getPropertyValue: (prop) => '',
    transitionDelay: '',
    transitionDuration: '',
    animationDelay: '',
    animationDuration: '',
    transitionProperty: '',
    transitionTimingFunction: ''
  })
}
vi.spyOn(document, 'getElementsByClassName').mockImplementation(() =>
  [{innerHTML: '<div></div>'}]
)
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

const prodScoreRules = global.matchApiMockPath('/backend/product-external/api/products/product-score-rules', addNewProdMock).value
useCommonStore().mutateProductScoringRules( prodScoreRules)
productScoringRules.productScoringConsideredRules = JSON.parse(JSON.stringify(productScoringRules.globalProductScoringObj))
productScoringRules.totalProductScore = 100
validationObj.nonMandatoryFieldObj.productData.usp['value'] = 'value'
validationObj.nonMandatoryFieldObj.productData.usp['isValid'] = true
flow1Store().mutateValidationObj(validationObj)
flow1Store().mutateUndoOption({show: false, clicked: true})

describe('ProductDetails', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductDetails, {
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
        $t: vi.fn(),
        $route: {
          query: {productName: 'apple', productSKU: '1234'},
          params: {
            productSku: ''
          }
        },
        $sanitize: function (text) { return text }
      }
    })
    component.vm.$sanitize = function (text) {
      return text
    }
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('toggleSizeChartPopUp', () => {
    component.vm.toggleSizeChart = true
    component.vm.toggleSizeChartPopUp()
    expect(component.vm.toggleSizeChart).toBeFalsy()
  })

  it('init', () => {
    component.vm.validator.usp = {
      value: 'USP value'
    }
    component.vm.$refs = {
      usp: {
        BliField: {
          value: ''
        }
      }
    }
    component.vm.init()
    expect(component.vm.$refs.usp.BliField.value).toEqual('USP value')
  })

  it('hideDescPlaceHolder', () => {
    global.window.tinymce = {execCommand: vi.fn(),
      activeEditor: {
        plugins: {
          wordcount: {
            body: {
              getCharacterCountWithoutSpaces: vi.fn()
            }
          }
        }
      }}
    component.vm.hideDescPlaceHolder()
    expect(component.vm.showPlaceholder).toEqual(false)
  })

  it('checkTextContent', () => {
    component.vm.validator.description.value = '<html></html>'
    component.vm.checkTextContent()
    expect(component.vm.showPlaceholder).toEqual(true)
  })
  it('sanitizeDescription', () => {
    component.vm.validator.description.value = '<html></html>'
    expect(component.vm.sanitizeDescription()).toBeUndefined()
  })

  it('checkTextContent', () => {
    component.vm.validator.description.value = '<html>abcdef</html>'
    component.vm.checkTextContent()
    expect(component.vm.showPlaceholder).toEqual(false)
  })

  it('checkDescriptionLength', () => {
    component.vm.validator.description.value = `<html>asdnkjhgsdfghjk</html>`
    expect(component.vm.checkDescriptionLength()).toEqual(28)
  })

  it('checkDescriptionLength without description and only html tags', () => {
    component.vm.validator.description.value = `<html></html>`
    expect(component.vm.checkDescriptionLength()).toEqual(0)
  })

  it('checkDescriptionLength without description and only html tags and instore switch on', () => {
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    component.vm.validator.description.value = `<html></html>`
    expect(component.vm.checkDescriptionLength()).toEqual(0)
  })

  it('checkDescriptionLength without description and only html tags and instore switch on and isPureInstoreProduct as true', () => {
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    validationObj.salesOption.instore = true
    validationObj.salesOption.b2cActivated = false
    component.vm.validator.description.value = ``
    expect(component.vm.checkDescriptionLength()).toEqual(0)
    expect(component.vm.validator.description.isValid).toBeTruthy()
  })

  it('toggleEditor with valid description', () => {
    component.vm.validator.description.isValid = true
    const editor = {
      on: function (param) {
        return vi.fn()
      }
    }
    editor.on('blur', () => {})
    editor.on('paste', () => {})
    editor.on('click', () => {})
    component.vm.toggleEditor(editor)
  })

  it('toggleEditor with event: blur, click and paste', () => {
    const editor = {
      on: function () {
        return vi.fn()
      }
    }

    vi.spyOn(editor, 'on').mockImplementationOnce((event, handler, options) => {
      component.vm.validator.description.isValid = true
      handler()
    }).mockImplementationOnce((event, handler, options) => {
      handler()
    }).mockImplementationOnce((event, handler, options) => {
      handler()
    }).mockImplementationOnce((event, handler, options) => {
      handler({msConvertURL: false})
    })

    component.vm.toggleEditor(editor)
    expect(editor.on).toHaveBeenCalledTimes(4)
  })

  it('toggleEditor with event: blur, click and paste', () => {
    const editor = {
      on: function () {
        return vi.fn()
      }
    }

    vi.spyOn(editor, 'on').mockImplementationOnce((event, handler, options) => {
      component.vm.validator.description.isValid = false
      handler()
    }).mockImplementationOnce((event, handler, options) => {
      handler()
    }).mockImplementationOnce((event, handler, options) => {
      handler()
    }).mockImplementationOnce((event, handler, options) => {
      handler({msConvertURL: false})
    })

    component.vm.toggleEditor(editor)
    expect(editor.on).toHaveBeenCalledTimes(4)
  })

  it('calculateProductScore for description with some score', () => {
    let description = `<!DOCTYPE html>
    <html>
    <head>
    </head>
    <body>
    </body>
    </html>`
    productScoringRules.productScoringConsideredRules['DESCRIPTION_RULE'].scoreValue = 0
    component.vm.calculateProductScore('description', description)
    expect(productScoringRules.productScoringConsideredRules['DESCRIPTION_RULE'].scoreValue).toEqual(0)
  })

  it('calculateProductScore for description with no ruleConfig', () => {
    // useCommonStore().getScoringRules.productScoreRules['DESCRIPTION_RULE'].ruleConfig = null
    useCommonStore().getScoringRules.productScoreRules = {
      DESCRIPTION_RULE: {
        ruleConfig: null,
        maxScore: 10
      }
    }
    let description = `<!DOCTYPE html>
    <html>
    <head>
    </head>
    <body>
      Mock text
    </body>
    </html>`
    productScoringRules.productScoringConsideredRules = {
      DESCRIPTION_RULE: {
        fields: {
          'description': 'adsdsdc'
        },
        functionName: 'calculateDescriptionScoring',
        scoreValue: 0
      }
    }
    component.vm.calculateProductScore('description', description)
    expect(productScoringRules.productScoringConsideredRules['DESCRIPTION_RULE'].scoreValue).toEqual(0)
  })

  it('calculateUspScoring 1', () => {
    let usp = `• Hello Hello Hello Hello
    • Hello Hello Hello Hello Hello
    • Hello Hello Hello!!`
    productScoringRules.productScoringConsideredRules['USP_RULE'] = {
      fields: {'usp': ''},
      functionName: 'calculateUspScoring',
      scoreValue: 5,
    }
    useCommonStore().getScoringRules.productScoreRules = {
      'USP_RULE': {
        "ruleConfig": [
          {
              "operator": ">=",
              "value": 10,
              "score": 2.5
          },
          {
              "operator": ">",
              "value": 20,
              "score": 5.0
          }
        ]
      }
    }
    component.vm.calculateProductScore('usp', usp)
    expect(productScoringRules.productScoringConsideredRules['USP_RULE'].scoreValue).toEqual(5)
  })

  it('calculateUspScoring 2', () => {
    useCommonStore().getScoringRules.productScoreRules = {
      'USP_RULE': {
        ruleConfig: null
      }
    }
    let usp = `• abc`
    productScoringRules.productScoringConsideredRules = {
      'USP_RULE': {
        fields: {'usp': ''},
        functionName: 'calculateUspScoring',
        scoreValue: 0
      }
    }
    component.vm.calculateProductScore('usp', usp)
    expect(productScoringRules.productScoringConsideredRules['USP_RULE'].scoreValue).toEqual(0)
  })

  it('calculateUspScoring 3', () => {
    useCommonStore().getScoringRules.productScoreRules = {
      'USP_RULE': {
        ruleConfig: [
          {
            'operator': '*',
            'value': 10,
            'score': 7.5
          },
          {
            'operator': '>',
            'value': 15,
            'score': 7.5
          },
          {
            'operator': '!=',
            'value': 15,
            'score': 7.5
          },
          {
            'operator': '<=',
            'value': 5,
            'score': 7.5
          },
          {
            'operator': '<',
            'value': 30,
            'score': 15
          }
        ]
      }
    }
    let usp = `• Hello Hello Hello Hello`
    productScoringRules.productScoringConsideredRules['USP_RULE'].scoreValue = 0
    component.vm.calculateProductScore('usp', usp)
    expect(productScoringRules.productScoringConsideredRules['USP_RULE'].scoreValue).toEqual(15)
  })


  it('setTinyMceOptionsForMobile', () => {
    navigator.__defineGetter__('userAgent', function () {
      return ['Mobileweb']
    })
    expect(component.vm.setTinyMceOptionsForMobile()).toBeUndefined()
  })
  it('setTinyMceOptionsForMobile', () => {
    commonActions.getDeviceType = vi.fn().mockReturnValue('Mweb')
    expect(component.vm.setTinyMceOptionsForMobile()).toBeUndefined()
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

  it('validateData of description', () => {
    component.vm.validator.description = {
      isValid: true,
      name: 'Description',
      validationFun: 'isEmpty',
      value: 'apples'
    }
    component.vm.validateData('description')
    expect(component.vm.validator.description).toBeTruthy()
  })

  it('validateData of usp', () => {
    component.vm.validator.description = {
      isValid: true,
      name: 'usp',
      validationFun: 'isEmpty',
      value: 'apples'
    }
    component.vm.validateData('usp')
    expect(component.vm.validator.usp).toBeTruthy()
  })
  it('validateData of usp with restricted keyword', () => {
    component.vm.validator.usp = {
      isValid: true,
      name: 'usp',
      validationFun: 'isEmpty',
      value: 'apples alcohol guns'
    }
    component.vm.validateData('usp')
    expect(component.vm.validator.usp).toBeTruthy()
  })

  it('validateData should call madeCorrectionToFields with "uniqueSellingPoint" when usp field is valid', () => {
    component.vm.madeCorrectionToFields = vi.fn()
    component.vm.validator.usp = {
      isValid: true,
      name: 'usp',
      validationFun: 'isEmpty',
      value: '• Valid USP content'
    }
    component.vm.validateData('usp')
    expect(component.vm.madeCorrectionToFields).toHaveBeenCalledWith('uniqueSellingPoint')
  })

  it('validateData should call madeCorrectionToFields with "description" when description field is valid', () => {
    component.vm.madeCorrectionToFields = vi.fn()
    component.vm.validator.description = {
      isValid: true,
      name: 'description',
      validationFun: 'isEmpty',
      value: 'Valid description content'
    }
      component.vm.validateData('description')
      expect(component.vm.madeCorrectionToFields).toHaveBeenCalledWith('description')
    })

    it('validateData should NOT call madeCorrectionToFields when field is invalid', () => {
      component.vm.madeCorrectionToFields = vi.fn()
      component.vm.validator.usp = {
        isValid: false,
        name: 'usp',
        validationFun: 'isEmpty',
        value: ''
      }
      const mockValidateData = vi.spyOn(productDetailSectionService, 'validateData')
      mockValidateData.mockImplementation((name, validator) => {
        validator[name].isValid = false
      })
      component.vm.validateData('usp')
      expect(component.vm.madeCorrectionToFields).not.toHaveBeenCalled()
      mockValidateData.mockRestore()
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
    component.vm.validator.usp.isValid = true
    component.vm.blurUspField()
    expect(component.vm.$refs.usp.BliField.value).toEqual('')
  })

  it('blurUspField', () => {
    component.vm.$refs = {
      usp: {
        BliField: {
          value: `apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf 
          apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhi
          apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf 
          apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhiapple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf 
          apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhiapple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf 
          apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhiapple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf 
          apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhiapple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf`
        }
      }
    }
    component.vm.validator.usp.value = `apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf 
    apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhi
    apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf 
    apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhiapple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf 
    apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhiapple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf 
    apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhiapple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf 
    apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhiapple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf 
    apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf apple ksjadkjdhs askhfsd aksddhifds kasdhisfd jhdsifuds dsakdjhsfkd ahsidf`
    component.vm.validator.usp.isValid = false
    expect(component.vm.blurUspField()).toBeUndefined()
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
        BliField:{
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
    component.vm.validator.usp.value = '• abc'
    expect(component.vm.checkUspLength('usp')).toEqual(3)
  })

  it('checkUspLength', () => {
    component.vm.validator.usp.value = 'abc'
    expect(component.vm.checkUspLength('productName')).toEqual(3)
  })

  it('checkUspLength', () => {
    component.vm.validator.usp.value = 'Kemampuan Kamera yang Terkesan Professional Samsung S10 Lite kini telah resmi menjadi daftar nama baru series Samsung Galaxy S10. Hadirnya Samsung Galaxy S10 Lite menandai upaya untuk memperluas pengalaman smartphone kelas flagship dengan performa yang tak cepat. Yang menarik dari Samsung S10 Lite yaitu memiliki kemampuan Super Steady Camera IOS. Dimana, fitur ini sangat cocok untuk Anda yang mendambakan pengambilan gambar dengan hasil yang menakjubkan. Bahkan, pengambilan gambar'
    expect(component.vm.checkUspLength('usp')).toEqual(484)
  })

  it('pasteHandler', () => {
    expect(component.vm.getDescriptionCharCount()).toBeUndefined()
    expect(component.vm.pasteHandler({msConvertURL: false})).toBeUndefined()
  })
  it('getDescriptionCharCount', () => {
    global.window.tinymce = {execCommand: vi.fn(),
      activeEditor: {
        plugins: {
          wordcount: {}
        }
      }}
    expect(component.vm.getDescriptionCharCount()).toBeUndefined()
  })
  it('pasteHandler with image', () => {
    expect(component.vm.pasteHandler({clipboardData: {items: {type: 'image'}}})).toBeUndefined()
  })

  it('pasteHandler without image', () => {
    expect(component.vm.pasteHandler({clipboardData: {items: {type: 'text'}}})).toBeUndefined()
  })
  it('getDescriptionCharCount', () => {
    global.window.tinymce = {execCommand: vi.fn(),
      activeEditor: {
        plugins: {
          wordcount: {}
        }
      }}
    expect(component.vm.getDescriptionCharCount()).toBeUndefined()
  })
  it('getProductSpecificationAttributes', () => {
    flow1Store().mutateProductSpecificationAttrData({})
  })
  it('isNeedRevision', () => {
    expect(component.vm.isNeedRevision('ATR_101')).toBeTruthy()
  })
  it('isRevised', () => {
    expect(component.vm.isRevised('ATR_101')).toBeFalsy()
  })
  it('madeCorrectionToFields with isNeedCorrection as false', () => {
    component = shallowMount(ProductDetails, {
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

  it('toggleContentGuideLinesPopup', () => {
    component.vm.showContentGuideLinesPopup = true
    component.vm.toggleContentGuideLinesPopup()
    expect(component.vm.showContentGuideLinesPopup).toBeFalsy()
  })
  it('openMobileSpecificationSection', () => {
    component.vm.openMobileSpecificationSection()
    expect(component.vm.openSpecificationSection).toBe(true)
  })
  it('closeMobileSpecificationSection', () => {
    const component = shallowMount(ProductDetails, {
      propsData: {
        isNeedCorrection: true,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['ATR_101'],
          merchantModifiedFields: []
        }
      },
      i18n,
      mocks: {
        $router: {go: vi.fn()},
        $route: {
          query: {productName: 'apple', productSKU: '12345'},
          params: {
            productSku: ''
          }
        },
        $t: vi.fn()
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
    component.vm.closeMobileSpecificationSection()
    expect(component.vm.openSpecificationSection).toBe(false)
  })
  it('openMobileKeyFeatures', () => {
    component.vm.openMobileKeyFeatures()
    expect(component.vm.openKeyFeatures).toBe(true)
  })
  it('typeInTextarea', () => {
    expect(component.vm.typeInTextarea()).toBeUndefined()
  })
  it('isMandatoryAttrPresent', () => {
    flow1Store().mutateSelectedCatName('handphone')
    const attr = [{
      attributeCode: 'BR-M036969',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: true,
      description: 'QnJhbmQgKFByZWRlZmluZWQp',
      descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
      id: '176cff65-5e57-4458-920d-2d120d471d222',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Brand',
      nameEnglish: 'Brand ENGLISH',
      screeningMandatory: true,
      searchAble: true,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: true
    }, {
      attributeCode: 'JE-2000004',
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      basicView: false,
      description: 'SmVuaXMgUmVtIG9uaW9u',
      descriptionEnglish: null,
      id: '56e6fe24-8bb3-4161-a1dc-46d678368a7c',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Jenis Rem',
      nameEnglish: null,
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: false
    }, {
      attributeCode: 'JE-2000008',
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      basicView: true,
      description: 'SmVuaXMgUmVtIG9uaW9u',
      descriptionEnglish: null,
      id: '56e6fe24-8bb3-4161-a1dc-46d678128382183a7c',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Jenis Rem235',
      nameEnglish: null,
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: false
    }, {
      attributeCode: 'JE-2000000',
      attributeType: 'DESCRIPTIVE_ATTRIBUTE',
      basicView: false,
      description: 'SmVuaXMgUmVtIG9uaW9u',
      descriptionEnglish: null,
      id: '56e6fe24-8bb3-4161-a1dc-46d678128382183324354',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Jenis Rem235235345',
      nameEnglish: null,
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: true,
      usp: true,
      variantCreatingUI: false,
      mandatory: false
    }, {
      attributeCode: 'TI-M000163',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: true,
      description: 'VGlwZSBPdXR3ZWFyIFdhbml0YQ==',
      descriptionEnglish: null,
      id: 'f85a85e7-61a0-49ea-b828-247af437445c',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Tipe Outwear',
      nameEnglish: null,
      screeningMandatory: false,
      searchAble: false,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: false
    }]
    flow1Store().mutateProductSpecificationAttrData(attr)
    expect(component.vm.isMandatoryAttrPresent).toBeUndefined()
  })
  it('closeMobileKeyFeatures', () => {
    const component = shallowMount(ProductDetails, {
      propsData: {
        isNeedCorrection: true,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['ATR_101'],
          merchantModifiedFields: []
        }
      },
      i18n,
      mocks: {
        $router: {go: vi.fn()},
        $route: {
          query: {productName: 'apple', productSKU: '12345'},
          params: {
            productSku: ''
          }
        },
        $t: vi.fn()
      }
    })
    validationObj.nonMandatoryFieldObj.productData.usp['value'] = 'value'
    validationObj.nonMandatoryFieldObj.productData.usp['isValid'] = true
    component.vm.closeMobileKeyFeatures()
    expect(component.vm.openKeyFeatures).toBe(false)
  })
  it('getDescriptionErrorMessgae with value and restricted keyword', () => {
    component.vm.validator.description = {
      value: 'apple alcohol',
      isValid: false
    }
    const commonStore = useCommonStore()
    commonStore.keywordValidationList = [{keyword: 'alcohol', keywordId:'123456'}]
    expect(component.vm.getDescriptionErrorMessage).toEqual('error-messages.restricted-keyword-error')
  })
  it('getDescriptionErrorMessgae without value', () => {
    component.vm.validator.description = {
      value: '',
      isValid: false
    }
    expect(component.vm.getDescriptionErrorMessage).toEqual('error-messages.must-be-filled')
  })
  
  it('getDescriptionErrorMessgae with value > 7000', () => {
    component.vm.validator.description.charCount = 70002
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({maximumCharactersWithoutFormattingDescription: 7000})
    expect(component.vm.getDescriptionErrorMessage).toEqual('add-new-product.max-desc-characters')
  })
  it('getDescriptionErrorMessgae with valid data', () => {
    component.vm.validator.description = {
      value: 'apple',
      isValid: true
    }
    expect(component.vm.getDescriptionErrorMessage).toEqual('add-new-product.product-description-step1')
  })
  it('getUspErrorMessage with more than 400 length', () => {
    component.vm.validator.usp.isValid = false
    component.vm.validator.usp.value = `•  
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    •  sdfsfgdfnsdkfgnskdfg 
    `
    expect(component.vm.getUspErrorMessage).toEqual('add-new-product.max-charachters')
  })
  it('getUspErrorMessage with restricted keyword', () => {
    component.vm.validator.usp.isValid = false
    component.vm.validator.usp.value = 'hello alcohol'
    expect(component.vm.getUspErrorMessage).toEqual('error-messages.restricted-keyword-error')
  })
  it('getUspErrorMessage with valid data', () => {
    component.vm.validator.usp.isValid = true
    component.vm.validator.usp.value = 'hello'
    expect(component.vm.getUspErrorMessage).toEqual('')
  })
  it('toggleRestrictedKeywordPopup', () => {
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    component.vm.toggleRestrictedKeywordPopup()
    expect(component.vm.openRestrictedPopup).toBeTruthy()
  })
  it('toggleRestrictedKeywordPopup with description', () => {
    validationObj.productData.description.value = 'alcogol'
    validationObj.nonMandatoryFieldObj.productInfo.usp.value = 'guns'
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    component.vm.toggleRestrictedKeywordPopup()
    expect(component.vm.openRestrictedPopup).toBeTruthy()
  })
  it('toggleRestrictedKeywordPopup with empty description', () => {
    validationObj.productData.description.value = ''
    validationObj.nonMandatoryFieldObj.productInfo.usp.value = ''
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    component.vm.toggleRestrictedKeywordPopup()
    expect(component.vm.openRestrictedPopup).toBeTruthy()
  })

  it('toggleRestrictedKeywordPopup', () => {
    component.vm.openRestrictedPopup = true
    validationObj.productData.description.value = 'apple'
    validationObj.nonMandatoryFieldObj.productInfo.usp.value = 'aguns'
    component.vm.toggleRestrictedKeywordPopup()
    expect(component.vm.openRestrictedPopup).toBeFalsy()
  })

  it('highlightKeyword', () => {
    component.vm.validator.description.value = '<html>abcdef alcohol</html>'
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    expect(component.vm.highlightKeyword('DESCRIPTION')).toBeUndefined()
  })

  it('applyHighlights', () => {
    component.vm.validator.description.value = '<html>abcdef alcohol</html>'
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    expect(component.vm.applyHighlights([], undefined, )).toEqual('')
  })

  it('highlightKeyword', () => {
    component.vm.validator.description.value = '<html>abcdef alcohol</html>'
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    expect(component.vm.highlightKeyword('USP')).toBeUndefined()
  })

  it('higlightDescRestrictedKeyword', () => {
    component.vm.validator.description.value = '<html>abcdef alcohol</html>'
    useCommonStore().mutateKeywordValidationList([{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}])
    expect(component.vm.higlightDescRestrictedKeyword()).toBeUndefined()
  })

  it('toggleCollapse', () => {
    component.vm.isCollapsed = false
    component.vm.toggleCollapse() 
    expect(component.vm.isCollapsed).toBeTruthy()
  })

  it('loadTinyMCEScript', () => {
    VueScript2.load = vi.fn().mockImplementation(() => Promise.resolve(42))
    expect(component.vm.loadTinyMCEScript()).toBeUndefined()
  })
  it('checkSizeAttrPresent else', () => {
    expect(component.vm.checkSizeAttrPresent).toBeFalsy()
  })
  it('checkSizeAttrPresent', () => {
    const flow1Stores = flow1Store()
    flow1Stores.categoryData = {
      catalog: {
        catalogCode: '10001',
        catalogType: 'MASTER_CATALOG',
        id: '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
        name: 'MASTER CATALOG'
      },
      categoryAttributes: [{
        attributeCode: 'BR-M036969',
        attributeType: 'DEFINING_ATTRIBUTE',
        basicView: true,
        description: 'QnJhbmQgKFByZWRlZmluZWQp',
        descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
        id: '176cff65-5e57-4458-920d-2d120d471d221',
        mainAttributeFlag: false,
        mainDefiningAttribute: false,
        name: 'Brand',
        nameEnglish: 'Brand ENGLISH 3',
        screeningMandatory: false,
        searchAble: true,
        sequence: 0,
        skuValue: false,
        usp: true,
        variantCreatingUI: false,
        variantCreation: false,
        mandatory: true
      }],
      sizeAttribute: true,
      categoryCode: 'AP-1000005',
      childCount: 0,
      defaultDescription: 'PHA+dGVzdGluZ2IgOTg0OTM4OTQ8L3A+',
      description: null,
      descriptionEnglish: 'bnVsbA==',
      display: false,
      id: '1c76df0b-8439-409b-a834-af58c36bdb4b',
      internalActivationInterval: null,
      logisticAdjustment: 1,
      masterCategoryReference: null,
      name: 'apple',
      nameEnglish: null,
      needIdentity: true,
      parentCategoryId: '2d12d31f-dcf5-41e6-981b-f7cf35a2c0dc',
      salesCategoryReference: null,
      sequence: 1,
      shippingResponses: [{
        ageLimit: null,
        deliveredByMerchant: false,
        directFlight: false,
        id: '2894bb19-9306-4911-8858-41e283b2fd94',
        specialHandling: true
      }],
      shortDescription: 'abcd',
      state: null,
      viewable: false,
      warranty: false
    }
    expect(component.vm.checkSizeAttrPresent).toBeFalsy()
  })
  it('computeCollapsedBasedOnDetailsFields flow1 collasped true 1', () => {
    validationObj.salesOption = {
      instore: true,
      b2cActivated: false
    }
    validationObj.productData = {
      description: {
        value: 'dsss'
      },
      usp: {
        value: 'sdsd'
      },
      sizeChartName: 'Size chart'
    }
    validationObj.nonMandatoryFieldObj = {
      productSpecification: {
        '123': {
          value: ['ABC']
      
        }
      },
      productData: {
        usp: {
          value: 'sdsd'
        }
      }
    }
    validationObj.productSpecification = {
      '1234': {
        value: ['ABC']
      }
    }
    component.vm.validator = {
      description: {
        value: 'dsss'
      },
      usp: {
        value: 'sdsd'
      }
    }
    const attr = [{
      attributeCode: 'BR-M036969',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: true,
      description: 'QnJhbmQgKFByZWRlZmluZWQp',
      descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
      id: '176cff65-5e57-4458-920d-2d120d471d223',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Brand',
      nameEnglish: 'Brand ENGLISH',
      screeningMandatory: true,
      searchAble: true,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: true
    }]
    commonActions.isInstoreSeller = vi.fn().mockReturnValue('true')
    component.vm._props.pageName = 'flow1'
    flow1Store().mutateProductSpecificationAttrData(attr)
    component.vm.computeCollapsedBasedOnDetailsFields()
    expect(component.vm.isCollapsed).toBeFalsy()
  })
  it('isAnyAttributeFilled', () => {
    validationObj.salesOption = {
        instore: true,
        b2cActivated: false
      },
      validationObj.sizeChartName = '',
      validationObj.nonMandatoryFieldObj = {
        productSpecification: {
          '123': {
            value: ['ABC']
        
          }
        },
        productData: {
          usp: {
            value: 'sdsd'
          }
        }
      },
      validationObj.productSpecification = {
        '1234': {
          value: ['ABC']
        }
      }
    validationObj.productData = {
      description: {
        value: 'dsss'
      },
      usp: {
        value: 'sdsd'
      },
      sizeChartName: 'Size chart'
    }
    commonActions.isInstoreSeller = vi.fn().mockReturnValue('true')
    component.vm._props.pageName = 'edit'
    component.vm.validator.description.value = ''
    component.vm.validator.usp = {
      value: ''
    }
    expect(component.vm.computeCollapsedBasedOnDetailsFields()).toBeUndefined()
    const attrs = [{
      attributeCode: 'BR-M036969',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: true,
      description: 'QnJhbmQgKFByZWRlZmluZWQp',
      descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
      id: '176cff65-5e57-4458-920d-2d120d471d224',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Brand',
      nameEnglish: 'Brand ENGLISH',
      screeningMandatory: true,
      searchAble: true,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: false
    }]
    flow1Store().mutateProductSpecificationAttrData(attrs)
  })
  it('computeCollapsedBasedOnDetailsFields flow1 collasped true 2', () => {
    validationObj.salesOption = {
      instore: true,
      b2cActivated: false
    }
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    component.vm._props.pageName = 'flow1'
    const attrs = [{
      attributeCode: 'BR-M036969',
      attributeType: 'PREDEFINED_ATTRIBUTE',
      basicView: true,
      description: 'QnJhbmQgKFByZWRlZmluZWQp',
      descriptionEnglish: 'QnJhbmQgKFByZWRlZmluZWQpIEVOR0xJU0g=',
      id: '176cff65-5e57-4458-920d-2d120d471d224',
      mainAttributeFlag: false,
      mainDefiningAttribute: false,
      name: 'Brand',
      nameEnglish: 'Brand ENGLISH',
      screeningMandatory: true,
      searchAble: true,
      sequence: 0,
      skuValue: false,
      usp: true,
      variantCreatingUI: false,
      mandatory: false
    }]
    flow1Store().mutateProductSpecificationAttrData(attrs)
    component.vm.computeCollapsedBasedOnDetailsFields()
    expect(component.vm.isCollapsed).toBeFalsy()
  })
  it('computeCollapsedBasedOnDetailsFields edit collasped true', () => {
    validationObj = {
      salesOption: {
        instore: true,
        b2cActivated: false
      },
      sizeChartName: '',
      nonMandatoryFieldObj: {
        productSpecification: {
          '123': {
            value: '-'
          }
        },
        productData: {
          usp: {
            value: '',
            isValid: true
          }
        }
      },
      productSpecification: {
        '1234': {
          value: '-'
        }
      },
      productData: {
        description: {
          value: '',
          isValid: true
        }
      }
    }
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    component.vm._props.pageName = 'edit'
    component.vm.validator.description.value = ''
    component.vm.validator.usp = {
      value: ''
    }
    component.vm.computeCollapsedBasedOnDetailsFields()
    expect(component.vm.isCollapsed).toBeFalsy()
  })
  it('computeCollapsedBasedOnDetailsFields collasped true - 1', () => {
    validationObj = {
      salesOption: {
        instore: true,
        b2cActivated: false
      },
      sizeChartName: '',
      nonMandatoryFieldObj: {
        productSpecification: {
          '123': {
            value: '-'
          }
        },
        productData: {
          usp: {
            value: '',
            isValid: true
          }
        }
      },
      productSpecification: {
        '1234': {
          value: '-'
        }
      },
      productData: {
        description: {
          value: '',
          isValid: true
        }
      }
    }
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    component.vm._props.pageName = 'edit'
    component.vm.validator.description = {
      isValid: true,
      value: ''
    }
    component.vm.validator.usp = {
      isValid: true,
      value: ''
    }
    component.vm.computeCollapsedBasedOnDetailsFields()
    expect(component.vm.isCollapsed).toBeTruthy()
  })
  it('computeCollapsedBasedOnDetailsFields collasped true - 2', () => {
    validationObj = {
      salesOption: {
        instore: true,
        b2cActivated: false
      },
      sizeChartName: '',
      nonMandatoryFieldObj: {
        productSpecification: {
          '123': {
            value: '-'
          }
        },
        productData: {
          usp: {
            value: '',
            isValid: false
          }
        }
      },
      productSpecification: {
        '1234': {
          value: '-'
        }
      },
      productData: {
        description: {
          value: '',
          isValid: false
        }
      }
    }
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    component.vm._props.pageName = 'edit'
    component.vm.validator.description = {
      isValid: true,
      value: ''
    }
    component.vm.validator.usp = {
      isValid: true,
      value: ''
    }
    component.vm.computeCollapsedBasedOnDetailsFields()
    expect(component.vm.isCollapsed).toBeTruthy()
  })
  it('updatedFieldsForOptimisation', () => {
    expect(component.vm.updatedFieldsForOptimisation()).toBeUndefined()
  })
  it('getMetaData', () => {
    productOptimisationStore().mutateSuggestionsToOptimiseProduct([{
      "impact" : "Visibility",
      "suggestionType": "Specification Update",
      "suggestionMetadata": ["Memory","RAM","Graphics"],
      "feedbackType": true
    }])
    expect(component.vm.getSuggestionsMetaData().includes('Memory', 'RAM', 'Graphics.')).toBeTruthy()
  })
  it('getMetaData with one metadata', () => {
    productOptimisationStore().mutateSuggestionsToOptimiseProduct([{
      "impact" : "Visibility",
      "suggestionType": "Specification Update",
      "suggestionMetadata": ["RAM"],
      "feedbackType": true
    }])
    expect(component.vm.getSuggestionsMetaData()).toEqual('RAM.')
  })
  it('getMetaData with one metadata with other than specification data', () => {
    productOptimisationStore().mutateSuggestionsToOptimiseProduct([{
      "impact" : "Visibility",
      "suggestionType": "Complete Specification Update",
      "suggestionMetadata": ["RAM"],
      "feedbackType": true
    }])
    expect(component.vm.getSuggestionsMetaData()).toEqual('')
  })
  it('getMetaData without meta data', () => {
    productOptimisationStore().mutateSuggestionsToOptimiseProduct([{
      "impact" : "Visibility",
      "suggestionType": "Specification Update",
      "suggestionMetadata": [],
      "feedbackType": true
    }])
    expect(component.vm.getSuggestionsMetaData()).toEqual('')
  })
  it('toggleFeedbackPopup for downVote', () => {
    component.vm.isSuggestionFeedbackOpen = false
    component = shallowMount(ProductDetails, {
      i18n,
      mocks: {
        $route: {query: {productSKU: 'AN-1245', productOptimisation: false}},
        $t: vi.fn()
      }
    })
    component.vm.toggleFeedbackPopup({isSubmit : false, feedbackValue : 'test'})
    expect(component.vm.isSuggestionFeedbackOpen).toBeTruthy()
  })
  it('toggleFeedbackPopup for upvote', () => {
    component = shallowMount(ProductDetails, {
      i18n,
      mocks: {
        $route: {query: {productSKU: 'AN-1245', productOptimisation: false}},
        $t: vi.fn()
      }
    })
    component.vm.isSuggestionFeedbackOpen = false
    component.vm.toggleFeedbackPopup({isSubmit : true, feedbackValue : 'test'})
    expect(component.vm.isSuggestionFeedbackOpen).toBeTruthy()
  })
  it('showProductOptimisiationBanner for product optimisation', () => {
    component = shallowMount(ProductDetails, {
      i18n,
      mocks: {
        $route: {query: {productSKU: 'AN-1245', productOptimisation: true}},
        $t: vi.fn()
      }
    })
    productOptimisationStore().mutateSuggestionsToOptimiseProduct([{
      "impact" : "Visibility",
      "suggestionType": "Specification Update",
      "suggestionMetadata": ["Memory,RAM,Graphics"],
      "feedbackType": true
    }])
    expect(component.vm.showProductOptimisiationBanner()).toBeTruthy()
  })
  it('showProductOptimisiationBanner for normal active page', () => {
    component = shallowMount(ProductDetails, {
      i18n,
      mocks: {
        $route: {query: {productSKU: 'AN-1245', productOptimisation: false}},
        $t: vi.fn()
      }
    })
    flow1Store().mutateIsSizeChartError(false)
    expect(component.vm.showProductOptimisiationBanner()).toBeFalsy()
  })
  it('upvoteFeedback', () => {
    component = shallowMount(ProductDetails, {
      i18n,
      mocks: {
        $route: {query: {productSKU: 'AN-1245', productOptimisation: true}},
        $t: vi.fn()
      }
    })
    flow1Store().mutateIsSizeChartError(true)
    expect(component.vm.upvoteFeedback()).toBeUndefined()
  })

  it('getIsSizeChartError watcher - should set isCollapsed to false when newValue is true', () => {
    component.vm.isCollapsed = true
    component.vm.$options.watch.getIsSizeChartError.call(component.vm, true)
    expect(component.vm.isCollapsed).toBeFalsy()
  })

  it('getIsSizeChartError watcher - should not change isCollapsed when newValue is false', () => {
    component.vm.isCollapsed = true
    component.vm.$options.watch.getIsSizeChartError.call(component.vm, false)
    expect(component.vm.isCollapsed).toBeTruthy()
  })

  it('getIsSizeChartError watcher - should set isCollapsed to false when newValue is truthy', () => {
    component.vm.isCollapsed = true
    component.vm.$options.watch.getIsSizeChartError.call(component.vm, 'error')
    expect(component.vm.isCollapsed).toBeFalsy()
  })

  it('getIsSizeChartError watcher - should not change isCollapsed when newValue is falsy', () => {
    component.vm.isCollapsed = true
    component.vm.$options.watch.getIsSizeChartError.call(component.vm, null)
    expect(component.vm.isCollapsed).toBeTruthy()
  })

  it('productFieldTracker module should be imported and available', () => {
    expect(productFieldTracker).toBeDefined()
    expect(productFieldTracker.trackFieldBlur).toBeDefined()
  })

  it('productFieldTracker trackFieldBlur can be called with description field', () => {
    vi.clearAllMocks()
    productFieldTracker.trackFieldBlur('description', 'test description')
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('description', 'test description')
  })

  it('toggleEditor editor blur should call tracker when pageName is flow1', () => {
    vi.clearAllMocks()
    component.vm._props.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    component.vm.validator.description = { value: 'test description', isValid: true }
    
    const editor = {
      on: vi.fn()
    }
    
    component.vm.toggleEditor(editor)
    
    const blurHandler = editor.on.mock.calls.find(call => call[0] === 'blur')?.[1]
    expect(blurHandler).toBeDefined()
    
    blurHandler()
    
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('description', 'test description')
  })
})
