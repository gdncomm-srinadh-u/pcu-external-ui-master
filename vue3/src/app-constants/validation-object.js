const validationObject = {
  createOrUpdateAttr: {},
  productInfo: {
    productName: {
      name: 'productName',
      validationFun: 'isEmpty',
      value: '',
      isValid: true
    },
    brand: {
      name: 'brand',
      validationFun: 'isEmpty',
      value: '',
      isValid: true,
      isSelected: true
    },
    category: {
      name: 'category',
      validationFun: 'isEmpty',
      value: '',
      isValid: true
    },
    description: {
      name: 'description',
      validationFun: 'isEmpty',
      value: '',
      isValid: true,
      charCount: 0
    }
  },
  bundleProduct: false,
  bundleRecipeError: false,
  salesOption: {
    b2cActivated: false,
    b2bActivated: false,
    instore: false
  },
  productData: {
    description: {
      name: 'description',
      validationFun: 'isEmpty',
      value: '',
      isValid: true,
      charCount: 0
    }
  },
  commonImages: {
    name: 'commonImages',
    images: [],
    isValid: true
  },
  copyProductInfo: {
    productName: {
      name: 'productName',
      validationFun: 'isDuplicateProductName',
      value: '',
      isValid: true
    }
  },
  productSpecification: {},
  productItems: [],
  mobileProductItems: [],
  pickupPointIds: [],
  fbbPickupPointIds: {},
  pickupPointsValidationState: {
    name: 'pickupPointValidation',
    isValid: true
  },
  productDimension: {
    length: {
      name: 'length',
      validationFun: 'measurementCheck',
      value: null,
      isValid: true
    },
    width: {
      name: 'width',
      validationFun: 'measurementCheck',
      value: null,
      isValid: true
    },
    height: {
      name: 'height',
      validationFun: 'measurementCheck',
      value: null,
      isValid: true
    },
    weight: {
      name: 'weight',
      validationFun: 'measurementCheck',
      value: null,
      isValid: true
    },
    shippingWeight: {
      name: 'shippingWeight',
      validationFun: 'measurementCheck',
      value: null,
      isValid: true
    }
  },
  shipping: {
    productType: {
      name: 'productType',
      validationFun: 'measurementCheck',
      value: 1,
      isValid: true
    },
    shippingAddress: {
      name: 'shippingAddress',
      validationFun: 'isEmpty',
      value: '123',
      isValid: true
    }
  },
  nonMandatoryFieldObj: {
    productInfo: {
      url: {
        name: 'url',
        value: '',
        validationFun: 'validUrl',
        isValid: true
      },
      usp: {
        name: 'usp',
        validationFun: 'isEmpty',
        value: '',
        isValid: true
      },
      freeSample: {
        name: 'freeSample',
        validationFun: 'isEmpty',
        value: false,
        isValid: true
      }
    },
    productData: {
      usp: {
        name: 'usp',
        validationFun: 'isEmpty',
        value: '',
        isValid: true
      },
      url: {
        name: 'url',
        value: '',
        validationFun: 'validUrl',
        isValid: true
      }
    },
    shipping: {
      defaultAddress: {
        name: 'defaultAddress',
        value: false
      },
      selectedDefaultAddress: {
        name: 'selectedDefaultAddress',
        value: false
      },
      productItemLogistics: []
    }
  },
  wholesaleSection: [],
  preOrderSection: {
    name: 'preOrder',
    preOrderType: '',
    value: '',
    isPreOrder: false,
    isValid: true,
    isSelected: true,
    isInRange: true
  },
  prototypeObj: {
    name: '',
    validationFun: 'isEmpty',
    value: '',
    isValid: true
  },
  wholesalePrototypeObj: {
    quantity: '',
    discount: '',
    price: '',
    error: {
      quantity: '',
      discount: '',
      price: ''
    }
  },
  productSuspension: {
    params: {
      page: 0,
      size: 50
    },
    payload: {
      businessPartnerCode: '',
      categoryCode: '',
      nameKey: '',
      skuKey: '',
      sortType: 'DESC'
    }
  },
  sizeChartCode: null,
  sizeChartName: null,
  sizeChartBusinessPartnerCode: null
}

export default validationObject
