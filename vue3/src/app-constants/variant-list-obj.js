const variantListObj = {
  data: {
    generatedItemName: null,
    id: null,
    attributesMap: {},
    gdnProductItemSku: '',
    markDefaultAddress: true,
    sourceItemCode: null,
    contentChanged: false,
    upcCode: {
      value: '',
      isValid: true,
      isReused: false,
      isExistsWithinSeller: false
    },
    sellerSku: {
      value: null,
      isValid: true,
      existingItemSku: null,
      error: ''
    },
    pickupPointId: '',
    productItemHashCode: '',
    productItemId: '',
    productType: null,
    dangerousGoodsLevel: 0,
    Images: [],
    showWholesaleDiscountError: {
      show: false,
      closed: false
    }
  },
  pickupPointObj: {
    id: null,
    pickupPointId: null,
    minimumStock: 0,
    display: false,
    buyable: false,
    cncDisplay: false,
    cncBuyable: false,
    discount: 0,
    price: null,
    salePrice: null,
    wholesalePriceActivated: false,
    fbbActivated: false,
    stock: {
      value: parseInt(0, 10),
      isValid: true
    },
    preOrderQuota: {
      initial: parseInt(0, 10),
      pending: parseInt(0, 10),
      oldPending: parseInt(0, 10),
      isValid: true
    },
    normalPrice: {
      value: parseInt(0, 10),
      en: parseInt(0, 10),
      in: parseInt(0, 10),
      isValid: true,
      error: ''
    },
    sellingPrice: {
      value: parseInt(0, 10),
      en: parseInt(0, 10),
      in: parseInt(0, 10),
      isValid: true,
      error: ''
    },
    b2bPrice: {
      value: parseInt(0, 10),
      en: parseInt(0, 10),
      in: parseInt(0, 10),
      isValid: true,
      error: ''
    },
    b2bManaged: false,
    b2bBuyable: false,
    b2bDisplay: false,
    wholesaleObj: [],
    buyableSchedule: {startDateTime: '', endDateTime: '', startDate: '', startTime: '', endDate: '', endTime: ''},
    discoverableSchedule: {startDateTime: '', endDateTime: '', startDate: '', startTime: '', endDate: '', endTime: ''}
  },
  headings: [
    'variant',
    'ean-upc',
    'merchant-sku',
    'stock',
    'min-stock',
    'display',
    'buyable',
    'normal-price',
    'discount',
    'selling-price',
    'upload-photos'
  ],
  step4Headings: [
    'upload-photos',
    'variant',
    'ean-upc',
    'merchant-sku',
    'stock',
    'min-stock',
    'display',
    'buyable',
    'normal-price',
    'discount',
    'selling-price'
  ],
  classNames: []
}

export default variantListObj
