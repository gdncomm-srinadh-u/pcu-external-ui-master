import { qrCodeStore } from '@vue3/store/module/qrcode-store'
import { createTestingPinia } from '@pinia/testing'


describe('promoteStore.js', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false })
  })

  it('mutation', () => {
    qrCodeStore().mutateCategoryMenuParent({
      name: 'apple',
      id: '1234',
      code: 'ap-1234'
    })
    expect(qrCodeStore().categoryMenuParent).toEqual({
      name: 'apple',
      id: '1234',
      code: 'ap-1234'
    })

    qrCodeStore().mutateQrGenerationType('')
    expect(qrCodeStore().getQrGenerationType).toEqual('')
  })
})
