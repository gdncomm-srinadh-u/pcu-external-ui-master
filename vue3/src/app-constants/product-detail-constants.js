const headersForWareHouseOrNonWareHouseMerchant = [
  {key: 'product-detail.section_heading.product_information', showTab: true},
  {key: 'product-detail.section_heading.price_stock', showTab: true},
  {key: 'product-detail.section_heading.dimension_shipment', showTab: true}
]
const productStatusData = [
  {
    title: 'product-detail.online',
    text: 'product-detail.online_subtext',
    value: {
      singleChannel: {
        buyable: true,
        display: true
      },
      biChannel: { 
        DEFAULT: {
          buyable: true,
          display: true
        }, 
        CNC: {
          buyable: false,
          display: false
        }
      }
    }
  }, {
    title: 'product-detail.offline',
    text: 'product-detail.offline_subtext',
    value: {
      singleChannel: {
        buyable: false,
        display: false
      },
      biChannel: { 
        DEFAULT: {
          buyable: false,
          display: false
        }, 
        CNC: {
          buyable: false,
          display: false
        }
      }
    },
  }, {
    title: 'product-detail.teaser',
    text: 'product-detail.teaser_subtext',
    value: {
      singleChannel: {
        buyable: false,
        display: true
      },
      biChannel: { 
        DEFAULT: {
          buyable: false,
          display: true
        }, 
        CNC: {
          buyable: false,
          display: false
        }
      }
    }
  }, {
    title: 'product-detail.b2b',
    text: 'product-detail.b2b_subtext',
    value: {
      singleChannel: {
        buyable: true,
        display: false,
      },
      biChannel: { 
        DEFAULT: {
          buyable: true,
          display: false
        }, 
        CNC: {
          buyable: false,
          display: false
        }
      }
    },
  }
]
const productStatusDataForExternalUsers = [
  {
    title: 'product-detail.online',
    text: 'product-detail.online_subtext',
    value: {
      singleChannel: {
        buyable: true,
        display: true,
      },
      biChannel: { 
        DEFAULT: {
          buyable: true,
          display: true
        }, 
        CNC: {
          buyable: false,
          display: false
        }
      }
    },
  }, {
    title: 'product-detail.offline',
    text: 'product-detail.offline_subtext',
    value: {
      singleChannel: {
        buyable: false,
        display: false,
      },
      biChannel: { 
        DEFAULT: {
          buyable: false,
          display: false
        }, 
        CNC: {
          buyable: false,
          display: false
        }
      }
    },
  }
]

const configState = {
  teaser: { buyable: false, display: true },
  buyable: { buyable: true, display: false },
  online: { buyable: true, display: true },
  offline: { buyable: false, display: false }
}

export default {
  headersForWareHouseOrNonWareHouseMerchant,
  productStatusData,
  productStatusDataForExternalUsers,
  configState
}
