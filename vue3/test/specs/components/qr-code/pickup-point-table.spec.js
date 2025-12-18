import { shallowMount } from '@blibli/migration-vue-test-utils'
import { useCommonStore } from '@vue3/store/module/common-store'
import { vitest, vi } from 'vitest'
import pickupPointTable from '@vue3/components/qr-code/js/pickup-point-table.js'
import { createTestingPinia } from '@pinia/testing'
import i18n from '@vue3/i18n'

document.cookie = document.cookie = 'Static-Base-Url="https://static-uatb.gdn-app.com"'

let businessPartner = {
  businessPartnerName: 'abc',
  businessPartnerCode: 'ABC-123',
  cncActivated: true,
  company: {
    cncActivated: true
  }
}

describe('pickup-point-table.js', () => {
  let component
  global.open = vi.fn()
  beforeEach(() => {
    component = shallowMount(pickupPointTable, {
      propsData: {
        'pickupPointsList': [{
          code: 'PP-0001'
        }, {
          code: 'PP-0002'
        }],
        selectedPickupPoints: {
          'PP-0001': {
            code: 'PP-0001'
          }
        },
        maxSelectionLimitReached: false
      },
      mocks: {
        $router: [],
        i18n,
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    useCommonStore().mutateBusinessPartner(businessPartner)
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('selectPickupPoint', () => {
    const selectedPP = {
      code: 'PP-0001'
    }
    expect(component.vm.selectPickupPoint(selectedPP)).toBeUndefined()
  })

  it('getPickupPointSelectedStatus', () => {
    const selectedPP = {
      code: 'PP-0001'
    }
    expect(component.vm.getPickupPointSelectedStatus(selectedPP.code)).toBeTruthy()
  })
})
