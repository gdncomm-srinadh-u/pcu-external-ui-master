import {shallowMount} from '@blibli/migration-vue-test-utils'
import { qrCodeStore } from '@vue3/store/module/qrcode-store'
import StoreQrPopupTemplate from '@vue3/components/qr-code/js/store-qr-popup-template.js'
import i18n from '@vue3/i18n'
import { createTestingPinia } from '@pinia/testing'
import { vitest, vi } from 'vitest'

document.cookie = document.cookie = 'Static-Base-Url="https://static-uatb.gdn-app.com"'

describe('store-qr-popup-template.js', () => {
  let component
  global.open = vitest.fn()
  beforeEach(() => {
    component = shallowMount(StoreQrPopupTemplate, {
      mocks: {
        $router: [],
        i18n,
        $t: vitest.fn(),
        $toast: {
          open: vitest.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        sizes: [
          {
            label: 'promote-store.poster',
            value: 'A1',
            displayModes: [
              {
                label: 'promote-store.light-mode',
                value: false
              },
              {
                label: 'promote-store.dark-mode',
                value: true
              }
            ],
            qrsPerPage: []
          },
          {
            label: 'promote-store.acrylic-stand',
            value: 'A5',
            displayModes: [
              {
                label: 'promote-store.light-mode',
                value: false
              },
              {
                label: 'promote-store.dark-mode',
                value: true
              }
            ],
            qrsPerPage: [
              {
                label: '1',
                value: 1
              },
              {
                label: '2',
                value: 2
              }
            ]
          },
          {
            label: 'promote-store.individual-qr-code',
            value: 'SINGLE_QR',
            displayModes: [],
            qrsPerPage: [
              {
                label: '1',
                value: 1
              },
              {
                label: '16',
                value: 16
              },
              {
                label: '32(4x8)',
                value: 32
              }
            ]
          }
        ],
        fullfillmentTypes: [
          {
            label: 'Click & Collect',
            value: 'C&C'
          },
          {
            label: 'Shipping',
            value: 'Shipping'
          }
        ],
        showPrice: false,
        selectedProductQrType: ''
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('getImageSrc', () => {
    qrCodeStore().mutateQrGenerationType('STORE')
    component.vm.qrData = {
      selectedSize: 'SINGLE_QR',
      selectedDisplayMode: null,
      selectedPerPage: 32
    }
    component.vm.qrImageObj = {
      STORE: {
        WITHOUT_PRICE: {
          SINGLE_QR: {
            '32': 'IndividualQrCode3x5cm32.webp'
          }
        }
      }
    }
    expect(component.vm.getImageSrc).toBe('https://static-uatb.gdn-app.com/xbulk-assets/templates/qrTemplates/static/SINGLE_QR32WITHOUT_PRICESTORE.webp')
  })
  it('getImageSrc', () => {
    qrCodeStore().mutateQrGenerationType('STORE')
    component.vm.qrData = {
      selectedSize: 'A1',
      selectedDisplayMode: false,
      selectedPerPage: null
    }
    expect(component.vm.getImageSrc).toBe('https://static-uatb.gdn-app.com/xbulk-assets/templates/qrTemplates/static/A1LIGHTWITHOUT_PRICESTORE.webp')
  })
  it('getImageSrc', () => {
    qrCodeStore().mutateQrGenerationType('PRODUCT')
    component.vm.qrData = {
      selectedSize: 'BY39',
      selectedDisplayMode: true,
      selectedPerPage: 1
    }
    component.vm._props.sizes = [
      {
        label: 'promote-store.small-lable-title',
        value: 'BY39',
        displayModes: [
          {
            label: 'promote-store.light-mode',
            value: false
          },
          {
            label: 'promote-store.dark-mode',
            value: true
          }
        ],
        qrsPerPage: [
          {
            label: '1',
            value: 1
          },
          {
            label: '15',
            value: 15
          }
        ]
      },
      {
        label: 'promote-store.triangle-lable-title',
        value: 'BY919',
        displayModes: [
          {
            label: 'promote-store.light-mode',
            value: false
          },
          {
            label: 'promote-store.dark-mode',
            value: true
          }
        ],
        qrsPerPage: [
          {
            label: '1',
            value: 1
          },
          {
            label: '4',
            value: 4
          }
        ]
      },
      {
        label: 'promote-store.individual-qr-code',
        value: 'SINGLE_QR',
        displayModes: [],
        qrsPerPage: [
          {
            label: '1',
            value: 1
          },
          {
            label: '16',
            value: 16
          },
          {
            label: '32(4x8)',
            value: 32
          }
        ]
      }
    ]
    component.vm._props.showPrice = true
    component.vm._props.selectedProductQrType = 'PRODUCT'
    expect(component.vm.getImageSrc).toBe('https://static-uatb.gdn-app.com/xbulk-assets/templates/qrTemplates/static/BY39DARK1WITH_PRICEPRODUCT.webp')
  })

  it('init', () => {
    const spy = vi.spyOn(component.vm, 'selectOption')
    component.vm.init()
    expect(spy).toHaveBeenCalledWith('SIZE')
  })

  it('selectOption default', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.qrData = {
      selectedSize: null,
      selectedDisplayMode: null,
      selectedPerPage: null
    }
    component.vm.selectOption()
    expect(spy).toHaveBeenCalledWith('selectTemplate', {
      selectedSize: null,
      selectedDisplayMode: null,
      selectedPerPage: null
    })
  })

  it('selectOption size', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectOption('SIZE')
    expect(spy).toHaveBeenCalledWith('selectTemplate', {
      selectedSize: 'A1',
      selectedDisplayMode: false,
      selectedPerPage: null
    })
  })

  it('selectOption size displayMode empty', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm._props.sizes[0].displayModes = []
    component.vm.selectOption('SIZE')
    expect(spy).toHaveBeenCalledWith('selectTemplate', {
      selectedSize: 'A1',
      selectedDisplayMode: null,
      selectedPerPage: null
    })
  })

  it('computed: getDisplayModes', () => {
    expect(component.vm.getDisplayModes).toEqual([{
      label: 'promote-store.light-mode',
      value: false
    },
    {
      label: 'promote-store.dark-mode',
      value: true
    }])
  })

  it('computed: getQrsPerPage', () => {
    expect(component.vm.getQrsPerPage).toEqual([])
  })

  it('computed: getGenerationType', () => {
    qrCodeStore().mutateQrGenerationType('STORE')
    component.vm._props.selectedPickupPointType = 'ALL_PRODUCTS'
    expect(component.vm.getGenerationType).toBe('ALL_PRODUCTS')
  })
})
