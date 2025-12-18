const qrCodeConstants = {
  excelTemplatesBasePath: '/xbulk-assets/templates/qrTemplates/csv_templates/',
  radioButtons: [{
    'id': 'get-qr-code',
    'heading': 'promote-store.get-qr-code',
    'subtext': 'promote-store.get-qr-code-subtext'
  }, {
    'id': 'use-our-template',
    'heading': 'promote-store.use-our-template',
    'subtext': 'promote-store.use-our-template-subtext'
  }],
  defaultImages: {
    dark: {
      checked: '/static/images/promote-store/darkChecked.jpg',
      unchecked: '/static/images/promote-store/darkUnchecked.jpg'
    },
    light: {
      checked: '/static/images/promote-store/lightChecked.jpg',
      unchecked: '/static/images/promote-store/lightUnchecked.jpg'
    }
  },
  templateTheme: {
    dark: {
      label: 'C1',
      src: '/static/images/promote-store/darkChecked.jpg'
    },
    light: {
      label: 'C2',
      src: '/static/images/promote-store/lightUnchecked.jpg'
    }
  },
  templateStoreButtons: [{
    'id': 'A5',
    'heading': 'promote-store.acrylic-stand',
    'subtext': 'promote-store.acrylic-stand-subtext',
    'imageSrc': '/static/images/promote-store/StoreSize1.png'
  }, {
    'id': 'A1',
    'heading': 'promote-store.poster',
    'subtext': 'promote-store.poster-subtext',
    'imageSrc': '/static/images/promote-store/StoreSize2.png'
  }],
  templateProductButtons: [{
    'id': 'BY39',
    'heading': 'promote-store.small-lable-title',
    'subtext': 'promote-store.small-lable-text',
    'imageSrc': '/static/images/promote-store/smallLable.png'
  }, {
    'id': 'BY919',
    'heading': 'promote-store.triangle-lable-title',
    'subtext': 'promote-store.triangle-lable-text',
    'imageSrc': '/static/images/promote-store/triangleLable.png'
  }],
  tutorialInfo: [{
    'image': 'createQrImage',
    'text': 'promote-store.create-QR-code'
  }, {
    'image': 'uniqueQrImage',
    'text': 'promote-store.unique_QR-code'
  }, {
    'image': 'gainProfitImage',
    'text': 'promote-store.gain-profit'
  }],
  productQRTypes: [{
    'title': 'promote-store.qr-for-each-product',
    'text': 'promote-store.total-2-lables',
    'value': true
  }, {
    'title': 'promote-store.qr-for-each-product-variant',
    'text': 'promote-store.total-3-lables',
    'value': false
  }],
  selectedProductLimit: 1000,
  qrPopupObject: {
    showImage: false,
    selectedRadio: '',
    isDarkTheme: true,
    selectedTemplate: '',
    previewImage: '',
    downloadFile: '',
    productSkuName: null,
    productSkuCode: null,
    showLoader: false,
    selectedProductLength: null,
    isQrCodeImageView: false
  },
  qrCodeConstants: {
    'use-our-template': {
      previewHeading: 'promote-store.select-size',
      downloadText: 'promote-store.download-template'
    },
    'get-qr-code': {
      previewHeading: 'promote-store.preview-image',
      previewSubtext: {
        store: 'promote-store.preview-subtext-store',
        product: 'promote-store.preview-subtext-product'
      },
      downloadText: 'promote-store.download-qr-code'
    }
  },
  pickupPointOptionsStore: [
    {
      label: 'promote-store.pickup-point-option-specific-label',
      description: 'promote-store.pickup-point-option-specific-description',
      value: 'SPECIFIC'
    },
    {
      label: 'promote-store.pickup-point-option-seller-location-label',
      description: 'promote-store.pickup-point-option-seller-location-description',
      value: 'SELLER_LOCATION'
    },
    {
      label: 'promote-store.pickup-point-option-all-label',
      description: 'promote-store.pickup-point-option-all-description',
      value: 'ALL'
    },
    {
      label: 'promote-store.all-products',
      description: 'promote-store.all-products-option-description',
      value: 'ALL_PRODUCTS'
    }
  ],
  cncFilter: [{
    text: 'product-listing.active',
    value: 'true'
  }, {
    text: 'product-listing.inactive-label',
    value: 'false'
  }],
  qrPickupPointTabs: [{
    name: 'Regular pickup point',
    disabled: !1
  }, {
    name: 'FBB pickup point',
    disabled: !1
  }],
  downloadStoreProductQrRequest: {
    'isDarkTheme': null,
    'qrPerPage': null,
    'templateSize': null,
    'qrGenerationType': null,
    'allStores': false,
    'productDetailsRequestList': []
  },
  qrL4L5CodeListSize: 25,
  qrL5page: 0,
  qrL5size: 50,
  qrtypeRequestMap: {
    STORE: 'STORE',
    ALLPRODUCTS: 'ALL_PRODUCTS',
    PRODUCT: 'PRODUCT',
    VARIANT: 'ITEM',
    PICKUPPOINT: 'ITEM_PICKUP_POINT',
    ADD_TO_BAG: 'ADD_TO_BAG'
  },
  storeQrsizes: [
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
  productQrsizes: [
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
  ],
  fullfillmentTypes: [
    {
      label: 'promote-store.click-and-collect',
      value: 'C&C'
    },
    {
      label: 'promote-store.shipping',
      value: 'Shipping'
    }
  ],
  productQRType: [
    {
      label: 'promote-store.product-qr-manual-label',
      description: 'promote-store.product-qr-manual-description',
      value: false
    },
    {
      label: 'promote-store.product-qr-bulk-label',
      description: 'promote-store.product-qr-bulk-description',
      value: true
    }
  ],
  productQRInstruction: {
    'step1': 'promote-store.create-product-qr-step1-instruction',
    'step2': 'promote-store.create-product-qr-step2-instruction',
    'step3': 'promote-store.create-product-qr-step3-instruction'
  },
  productQrTypeOptions: [
    {
      label: 'promote-store.product-qr-option-product-level-label',
      description: 'promote-store.product-qr-option-product-level-description',
      value: 'PRODUCT'
    },
    {
      label: 'promote-store.product-qr-option-variant-level-label',
      description: 'promote-store.product-qr-option-variant-level-description',
      value: 'VARIANT'
    },
    {
      label: 'promote-store.product-qr-option-pickup-point-level-label',
      description: 'promote-store.product-qr-option-pickup-point-level-description',
      value: 'PICKUPPOINT'
    },
    {
      label: 'promote-store.product-qr-option-go-to-bag-label',
      description: 'promote-store.product-qr-option-go-to-bag-description',
      description_for_non_cnc_seller: 'promote-store.product-qr-option-go-to-bag-description-for-non-cnc-seller',
      value: 'ADD_TO_BAG',
      tooltipText: 'promote-store.product-qr-option-go-to-bag-tooltip'
    }
  ],
  productQrDownloadTemplate: {
    PRODUCT: {
      text: 'promote-store.product-qr-bulk-download-product-level-template',
      fileName: 'ProductLevelTemplate.xlsx'
    },
    VARIANT: {
      text: 'promote-store.product-qr-bulk-download-variant-level-template',
      fileName: 'VariantLevelTemplate.xlsx'
    },
    PICKUPPOINT: {
      text: 'promote-store.product-qr-bulk-download-pp-level-template',
      fileName: 'PickupPointLevelTemplate.xlsx'
    },
    ADD_TO_BAG: {
      text: 'promote-store.product-qr-bulk-download-pp-scan-and-go-level-template',
      fileName: 'AddToBagTemplate.xlsx'
    }
  },
  productQrL3Request: {
    'searchKey': '',
    'categoryCodes': [],
    'pickupPointCode': [],
    'cncActivated': true
  },
  qrTemplateBasePath: '/xbulk-assets/templates/qrTemplates/static/',
  defaultFulfillmentData: [{ value: 'C&C', label: 'promote-store.click-and-collect' }],
  bulkMaxSizeInByte: 26214400
}

export default qrCodeConstants
