const activeListingRequestObj = {
  requestBody: {
    merchantCode: '',
    keyword: '',
    categoryCodes: [],
    pickupPointCodes: [],
    inStock: false,
    archived: false,
    suspended: null,
    b2cActivated: null,
    b2bActivated: null,
    productSkus: [],
    promoTypes: [],
    sortField: '',
    sortOrder: 'DESC'
  },
  params: {
    page: 0,
    size: 50
  }
}

const inActiveListingRequestObj = {
  requestBody: {
    businessPartnerCode: '',
    categoryCodes: [],
    searchKey: '',
    pickupPointCodes: [],
    orderBy: 'updatedDate',
    sortBy: 'DESC'
  },
  params: {
    type: '',
    page: 0,
    size: 50
  }
}

const inProcessListingRequestObj = {
  requestBody: {
    criteria: '',
    categoryCodes: [],
    searchKey: '',
    sortBy: 'DESC',
    orderBy: 'submittedDate'
  },
  params: {
    page: 0,
    size: 50
  }
}

const listingUpdateReqObj = {
  'itemSku': '',
  'prices': [{
    'channelId': 'DEFAULT',
    'discountAmount': null,
    'discountEndDate': null,
    'discountPercentage': null,
    'discountStartDate': null,
    'id': null,
    'price': null,
    'promotionName': null,
    'salePrice': null
  }],
  'b2bFields': {
    'status': '',
    'managed': null,
    'basePrice': null
  },
  'deltaStock': null,
  'status': '',
  'wholesalePriceActivated': null,
  'off2OnActiveFlag': null,
  'synchronizeStock': null,
  'version': null,
  'pickupPointCode': '',
  'cncActivated': null,
  'fbbActivated': null,
  'scheduleRemoval': undefined,
  'itemUpdate': undefined
}

export default {
  activeListingRequestObj,
  inActiveListingRequestObj,
  inProcessListingRequestObj,
  listingUpdateReqObj
}
