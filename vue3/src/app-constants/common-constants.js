const LOCATION_HOST = 'https://' + window.location.host
const BASE_EXTERNAL_PATH = '/external/product'

export default {
  productURL: 'https://www.blibli.com/product-detail-',
  routePagePath: {
    productSearch: '/external/AddProductSearch',
    productList: '/external/product'
  },
  blibliProductRedirectionUrl: 'https://www.blibli.com/p/product-detail/ps--',
  bulk_upload_tutorial: 'https://seller.blibli.com/learning/guide?articleCode=ART-00016',
  wholesaleTutorialUrl: 'https://seller.blibli.com/learning/guide?articleCode=ART-00148',
  preOrderTutorialUrl: 'https://seller.blibli.com/learning/guide/article/ART-20314/produk-pre-order',
  priceSimulationArticle: 'https://seller.blibli.com/learning/guide/article/ART-20369/skema-kunci-harga-di-promo-blibli-flash-sale-promo-tematik',
  otherMarketPlaceLearnMoreUrl: 'https://seller.blibli.com/learning/guide/article/ART-21415/upload-produk-dari-marketplace-lain',
  multiPpTemplate: 'mta/template',
  staticFilePath: 'wcsstore/Indraprastha/Uploads/templates',
  freeSampleLink: 'https://seller.blibli.com/learning/internal/guide/ART-20527',
  priceLockTutorialUrl: 'https://seller.blibli.com/learning/guide/article/ART-20369/lock-campaign-price-scheme-flash-sale-thematic-promo',
  officialStoreUrl: 'https://seller.blibli.com/pengembangan-usaha/official-store',
  campaignWarningTickerUrl: LOCATION_HOST + '/merchant-promo/promo?needRevision=true',
  sellerCareHotlineUrl: 'mailto:seller.care@blibli.com',
  blibliSellers: 'https://onelink.to/bliblisellers',
  url: {
    'preview_product': LOCATION_HOST + BASE_EXTERNAL_PATH + '/in-process/waiting-for-approval',
    'preview_product_live': `${LOCATION_HOST}${BASE_EXTERNAL_PATH}/active/all`,
    'need_correction_product': LOCATION_HOST + BASE_EXTERNAL_PATH + '/in-process/need-correction',
    'mta_dashboard': LOCATION_HOST + '/MTA/dashboard/',
    'mta_product': LOCATION_HOST + BASE_EXTERNAL_PATH,
    'product_listing': LOCATION_HOST + BASE_EXTERNAL_PATH,
    'out_of_stock_listing': `${LOCATION_HOST}${BASE_EXTERNAL_PATH}/out-of-stock`,
    'inactive_product_listing': LOCATION_HOST + BASE_EXTERNAL_PATH + '/in-active',
    'cnc_product_listing': LOCATION_HOST + '/MTA/product/external/click-and-collect',
    'products_in_process': LOCATION_HOST + BASE_EXTERNAL_PATH + '/in-process/waiting-for-approval'
  },
  tinyMceOptions: {
    menubar: false,
    toolbar: `fullscreen undo redo bold italic underline strikethrough blocks removeformat bullist numlist ltr alignleft aligncenter alignright alignjustify image link code charmap table hr preview`,
    height: '200px',
    automatic_uploads: false,
    convert_urls: false,
    plugins: `print, preview, fullpage, searchreplace,
      autolink, directionality, visualblocks, visualchars, fullscreen,
      image, link, media, template, codesample, table, charmap, hr, pagebreak,
      nonbreaking, anchor, toc, insertdatetime, advlist, lists, wordcount,
      imagetools, textpattern, help, code, paste`
  },
  tinymceCdnUrl: 'https://cdnjs.cloudflare.com/ajax/libs/tinymce/5.10.9/tinymce.min.js',
  searchStoreObj: {
    searchString: '',
    categorySuggestionList: [],
    productList: {
      content: [],
      pageMetaData: {
        page: 0,
        size: 10,
        totalItems: 0
      }
    },
    selectedFilter: {
      keyword: '',
      categoryId: '',
      categoryList: null
    },
    isLoading: false,
    categoryTotalCount: null,
    isSearchPageVisited: false
  },
  shippingTypeHeading: [
    {
      productType: 1,
      shippingTypeTitle: 'product-detail.shipping-data-1-title',
      shippingTypeData: 'product-detail.shipping-data-1-value'
    },
    {
      productType: 2,
      shippingTypeTitle: 'product-detail.shipping-data-2-title',
      shippingTypeData: 'product-detail.shipping-data-2-value'
    },
    {
      productType: 3,
      shippingTypeTitle: 'product-detail.shipping-data-3-title',
      shippingTypeData: 'product-detail.shipping-data-3-value'
    }
  ],
  createNewProdObj: {
    masterCatalogDetails: null,
    masterCategoryDetails: null,
    topCategorySuggestions: [],
    productsByNameAndId: [],
    selectedRecommendedCategory: '',
    variantCategoryDetails: {},
    specificProductDetails: {},
    shippingValue: 0,
    currentStep: 1,
    isShippingFlag: false,
    isAttributeInfoFlag: false,
    attributeValuesObj: {},
    brandSuggestions: [],
    stepDetails: {
      step1: {},
      step2: {},
      step3: {}
    },
    definingAttributeObj: {},
    flow1ProductInfo: {},
    brandId: '',
    brandPredefinedAllowedVal: {},
    brandValue: ''
  },
  productInfoObj: {
    name: '',
    brand: '',
    categoryName: '',
    description: '',
    longDescription: '',
    productBusinessPartnerAttributes: {},
    uniqueSellingPoint: '',
    url: '',
    brandValueObj: {}
  },
  stepList: {
    1: {
      label: 'steps.product-information',
      active: true,
      doneImage: '/static/images/external-product/info/Checklist.svg'
    },
    2: {
      label: 'steps.product-specification',
      mainImage: '/static/images/external-product/info/SpecificationActive.svg',
      activeImg: '/static/images/external-product/info/SpecificationActive.svg',
      doneImage: '/static/images/external-product/info/Checklist.svg',
      active: false
    },
    3: {
      label: 'steps.price-stock-info',
      active: false
    }
  },
  flow1: {
    createNewProduct: {
      currentStep: 1,
      productName: '',
      selectedBrandData: {},
      subCatId: ' ',
      selectedCatCode: null,
      productInfoAttributes: [],
      productSpecificationAttributes: [],
      productItemAttributes: [],
      allAttrValues: {},
      attrDataFlag: false,
      basicViewFlag: false,
      addBrandPopUpFlags: {
        showAddBrandComponent: false,
        showBrandListComponent: false
      },
      availableBrandsList: {
        content: [],
        metadata: {
          page: 0,
          size: 10,
          totalItems: 0
        }
      },
      selectedTop5Cat: null,
      productDetailsOfSelectedTopCategory: null,
      selectedCatName: '',
      businessPartner: { pickupPoints: [], company: {} },
      variantList: [],
      seletedAttrValues: {},
      familyColorAttrCode: null,
      selectedColorFamily: {},
      productCode: '',
      selectedCatObj: {},
      sellingPriceValue: 0,
      pasteHereFlag: false,
      isInvalidBrand: true,
      isExistingProduct: false,
      oldProductCode: null,
      categoryChangeFlag: false,
      noWareantyFlag: false,
      switchableMode: null,
      topCatSuggestions: []
    },
    validationObj: {
      productInfo: {},
      commonImages: {},
      productData: {},
      productSpecification: {},
      productItems: []
    },
    headers: [
      {key: 'add-new-product.product-information', showTab: true},
      {key: 'add-new-product.product-specification', showTab: true},
      {key: 'add-new-product.price-stock-info', showTab: true},
      {key: 'add-new-product.shipping', showTab: true}
    ],
    productCreationHeaders: [
      {key: 'ra_product.product-info', sectionId: 'product-info'},
      {key: 'bundle_product.product_heading', sectionId: 'product-info'},
      {key: 'ra_product.photo-video', sectionId: 'photo-video'},
      {key: 'ra_product.product-details', sectionId: 'product-details'},
      {key: 'ra_product.pickup-fbb', sectionId: 'pickup-fbb'},
      {key: 'product-detail.price-stock', sectionId: 'price-stock'},
      {key: 'ranch_market.distribution_info', sectionId: 'distribution-section'},
      {key: 'add-new-product.shipping', sectionId: 'shipping'}
    ],
    sectionTrackerNameMap: {
      'product-info': 'product_info',
      'photo-video': 'photo_video',
      'product-details': 'product_details',
      'pickup-fbb': 'pick_up_point',
      'price-stock': 'price_stock',
      'shipping': 'shipping'
    }
  },
  validator: {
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
      }
    },
    salesOption: {
      b2bActivated: false,
      b2cActivated: false,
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
          isValid: true,
          validationFun: 'validUrl'
        },
        usp: {
          name: 'usp',
          validationFun: 'isEmpty',
          value: '',
          isValid: true
        },
        freeSample: {
          name: 'freeSample',
          validationFun: '',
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
    }
  },
  distributionData: {
    distributionProductName: {
      name: 'distributionProductName',
      validationFun: 'isEmpty',
      value: '',
      isValid: true
    },
    distributionCategory: {
      name: 'distributionCategory',
      validationFun: 'isEmpty',
      value: '',
      isValid: true
    },
    distributionItemMap: {}
  },
  bulkUploadUrl: '/backend/product-external/api/products/upload/template-bulk-upload',
  errorMap: [{
    function: 'checkSameTiering',
    column: 'quantity',
    value: 'wholesale-section.same-quantity-error'
  }, {
    function: 'checkMinValue',
    column: 'quantity',
    value: 'wholesale-section.min-quantity-error',
    minValue: 2
  }, {
    function: 'checkSameTiering',
    column: 'discount',
    value: 'wholesale-section.same-discount-error'
  }, {
    function: 'checkMinValue',
    column: 'price',
    value: 'wholesale-section.min-price-error',
    minValue: ''
  }, {
    function: 'checkMinValue',
    column: 'discount',
    value: 'wholesale-section.discount-zero-error',
    minValue: 1
  }, {
    function: 'checkMinDiscountConfig',
    column: 'discount',
    value: 'wholesale-section.min-discount-error'
  }],
  l5PageSize: 50,
  maxAllowedUploadedFiles: 5,
  maxWholesaleTiering: 5,
  shippingSettingPageUrl: `${window.location.origin}/settings/shipping`,
  pickupPointPageUrl: `${window.location.origin}/store/address`,
  editPinPointPageUrl: code => `${window.location.origin}/store/address/${code}/edit`,
  specialMarginUrl: `${window.location.origin}/contract?tab=special`,
  marginUrl: `${window.location.origin}/contract?tab=margin`,
  addressArray: ['address1', 'address2', 'cityName', 'provinceName', 'districtName', 'subDistrictName', 'zipCode'],
  promoKeys: [{
    key: 'PROMO',
    value: 'product-listing.promo',
    helperText: 'product-listing.promo_bundling.have_promo'
  }, {
    key: 'WHOLESALE',
    value: 'product-listing.promo_bundling.WHOLESALE',
    helperText: 'product-listing.promo_bundling.have_whole_sale_price'
  }, {
    key: 'WHOLESALE_PRICE',
    value: 'product-listing.promo_bundling.WHOLESALE_PRICE',
    helperText: 'product-listing.promo_bundling.have_whole_sale_price'
  }, {
    key: 'INSTORE',
    value: 'product-detail.instore',
    helperText: 'product-listing.promo_bundling.o2o_active'
  }, {
    key: 'PREORDER',
    value: 'product-detail.preorder',
    helperText: 'product-listing.promo_bundling.preorder_item'
  }],
  preOrderOptions: [{
    text: 'add-new-product.day',
    value: 'DAYS'
  }, {
    text: 'add-new-product.week',
    value: 'WEEK'
  }],
  promoTabs: [{
    name: 'onGoing',
    text: 'campaign_promo.ongoing'
  }, {
    name: 'registered',
    text: 'campaign_promo.registered'
  }],
  uspLength: 400,
  salesOption: [{
    text: 'b2b.all',
    value: 'All'
  }, {
    text: 'b2b.blibli',
    value: 'Blibli'
  }, {
    text: 'b2b.bfb',
    value: 'BFB'
  }, {
    text: 'b2b.blibli_and_bfb',
    value: 'Blibli & BFB'
  }],
  dimensionUpperLimit: 100000,
  weightUpperLimt: 100000000,
  pickupPointTypeFilter: ['regular', 'fbb', 'click_and_collect'],
  breadcrumbsRoutePath: {
    assembly: [{
      path: 'product_assembly.product_bundle_stock',
      routeTo: 'assemblyListing'
    },
    {
      path: 'product_assembly.assembly_request_form',
      routeTo: 'assemblyRequestForm'
    }],
    disassembly: [{
      path: 'product_assembly.product_bundle_stock',
      routeTo: 'disassemblyListing'
    },
    {
      path: 'product_assembly.disassembly_request_form',
      routeTo: 'disassemblyRequestForm'
    }],
    transferRequest: [{
      path: 'product_assembly.product_bundle_stock',
      routeTo: 'transferRequestListing'
    },
    {
      path: 'product_assembly.transfer_request_form',
      routeTo: 'transferRequestForm'
    }]
  },
  PICKUP_POINT_THRESHOLD: 100,
  stockTypeKeyMap: {
    stock: 'value',
    preOrderQuota: 'pending',
    oldStock: 'oldValue',
    oldPreOrderQuota: 'oldPending'
  },
  eanUpcAllowedCharactersLimit: [0,5,8,12,13,14,15]
}
