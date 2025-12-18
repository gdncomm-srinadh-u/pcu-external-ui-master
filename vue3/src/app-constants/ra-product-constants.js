export default {
  pickupPoints: {
    regular: {
      key: 'ra_product.shipping_label',
      value: false,
      isShown: false,
      tooltipMsg: 'ra_product.shipping_tooltip'
    },
    cnc: {
      key: 'ra_product.cnc_label',
      value: false,
      isShown: false,
      tooltipMsg: 'ra_product.cnc_tooltip'
    },
    fbb: {
      key: 'ra_product.fbb_label',
      value: false,
      isShown: false,
      tooltipMsg: 'ra_product.fbb_tooltip'
    },
    offlineToOnline: {
      key: 'ra_product.instore_label',
      value: false,
      isShown: false,
      tooltipMsg: 'ra_product.instore_tooltip'
    }
  },
  pickupPointRequestBody: {
    businessPartnerCode: '',
    sortDirection: 'DESC',
    sortedBy: 'defaultAddress',
    keyword: '',
    isEdit: false,
    defaultAddress: false,
    cncActivated: null,
    productSku: null,
    fbbActivated: null
  },
  bulkUpdateOptions: {
    'regular': {
      text: 'product-listing.regular',
      value: 'regular',
      isShown: true,
      isDisabled: false
    },
    'logistic': {
      text: 'product-listing.logisticProduct_name',
      value: 'logistic',
      isShown: true,
      isDisabled: false
    },
    'vat': {
      text: 'product-listing.vat',
      value: 'vat',
      isShown: false,
      isDisabled: false
    },
    'instore': {
      text: 'product-listing.instore',
      value: 'instore',
      isShown: false,
      isDisabled: false
    },
    'basicInfo': {
      text: 'product-listing.basic-info',
      value: 'basicInfo',
      isShown: false,
      isDisabled: false
    },
    'delete': {
      text: 'product-listing.delete',
      value: 'delete',
      isShown: true,
      isDisabled: false
    }
  },
  singlePickupPointErrorCodes: ['ERR-PBP100001', 'ERR-PBP100002', 'ERR-PBP100003', 'ERR-PBP100013'],
  promoDropDownValues: [{
    promoTypeName: 'combodiscount',
    promoTypeKey: 'COMBO'
  }, {
    promoTypeName: 'campaign',
    promoTypeKey: 'CAMPAIGN'
  }, {
    promoTypeName: 'flashsale',
    promoTypeKey: 'FLASH_SALE'
  }, {
    promoTypeName: 'freegift',
    promoTypeKey: 'FREE_GIFT'
  }, {
    promoTypeName: 'freesample',
    promoTypeKey: 'FREE_SAMPLE'
  }, {
    promoTypeName: 'promodiscount',
    promoTypeKey: 'PROMO_DISCOUNT'
  }],
  pickupPointParams: {
    page: 0,
    size: 20
  },
  itemPickuppointObj: {},
  singlePickupPointRequest: {
    createdBy: null,
    createdDate: null,
    id: null,
    itemName: '',
    pickupPointCode: '',
    pickupPointName: '',
    storeId: null,
    updatedBy: null,
    updatedDate: null,
    version: null,
    itemSku: ''
  },
  onBoardingImagesArray: [
    '/static/images/external-product/product-info.svg',
    '/static/images/external-product/photo-and-video.svg',
    '/static/images/external-product/price-and-stock.svg'
  ],
  onBoardingMobileImagesArray: [
    '/static/images/external-product/product-info-mobile.webp',
    '/static/images/external-product/photo-and-video-mobile.webp',
    '/static/images/external-product/price-and-stock-mobile.webp'
  ],
  emoticonsRegex: /\ud83c\udff4(\udb40[\udc61-\udc7a])+\udb40\udc7f|(\ud83c[\udde6-\uddff]){2}|([\#\*0-9]\ufe0f?\u20e3)|(\u00a9|\u00ae|[\u203c\u2049\u20e3\u2122\u2139\u2194-\u2199\u21a9\u21aa\u231a\u231b\u2328\u23cf\u23e9-\u23fa\u24c2\u25aa\u25ab\u25b6\u25c0\u25fb-\u25fe\u2600-\u2604\u260e\u2611\u2614\u2615\u2618\u261d\u2620\u2622\u2623\u2626\u262a\u262e\u262f\u2638-\u263a\u2640\u2642\u2648-\u2653\u265f\u2660\u2663\u2665\u2666\u2668\u267b\u267e\u267f\u2692-\u2697\u2699\u269b\u269c\u26a0\u26a1\u26a7\u26aa\u26ab\u26b0\u26b1\u26bd\u26be\u26c4\u26c5\u26c8\u26ce\u26cf\u26d1\u26d3\u26d4\u26e9\u26ea\u26f0-\u26f5\u26f7-\u26fa\u26fd\u2702\u2705\u2708-\u270d\u270f\u2712\u2714\u2716\u271d\u2721\u2728\u2733\u2734\u2744\u2747\u274c\u274e\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27a1\u27b0\u27bf\u2934\u2935\u2b05-\u2b07\u2b1b\u2b1c\u2b50\u2b55\u3030\u3036\u3004\u327F\u3020\u3012\u303d\u3297\u3299]|\ud83c[\udc04\udccf\udd70\udd71\udd7e\udd7f\udd8e\udd91-\udd9a\udde6-\uddff\ude01\ude02\ude1a\ude2f\ude32-\ude3a\ude50\ude51\udf00-\udf21\udf24-\udf93\udf96\udf97\udf99-\udf9b\udf9e-\udff0\udff3-\udff5\udff7-\udfff]|\ud83d[\udc00-\udcfd\udcff-\udd3d\udd49-\udd4e\udd50-\udd67\udd6f\udd70\udd73-\udd7a\udd87\udd8a-\udd8d\udd90\udd95\udd96\udda4\udda5\udda8\uddb1\uddb2\uddbc\uddc2-\uddc4\uddd1-\uddd3\udddc-\uddde\udde1\udde3\udde8\uddef\uddf3\uddfa-\ude4f\ude80-\udec5\udecb-\uded2\uded5-\uded7\udedc-\udee5\udee9\udeeb\udeec\udef0\udef3-\udefc\udfe0-\udfeb\udff0]|\ud83e[\udd0c-\udd3a\udd3c-\udd45\udd47-\ude7c\ude80-\ude88\ude90-\udebd\udebf-\udec5\udece-\udedb\udee0-\udee8\udef0-\udef8])((\ud83c[\udffb-\udfff])?(\ud83e[\uddb0-\uddb3])?(\ufe0f?\u200d([\u2000-\u3300]|[\ud83c-\ud83e][\ud000-\udfff])\ufe0f?)?)*/g,
  validEanUpcLengthList: [5, 8, 12, 13]
}
