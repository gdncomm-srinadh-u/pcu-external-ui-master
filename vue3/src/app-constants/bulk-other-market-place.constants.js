const uploadBannerContent = [{
  title: 'other_marketplace.banner_title_1',
  description: 'other_marketplace.banner_desc_1',
},
{
  title: 'other_marketplace.banner_title_2',
  description: 'other_marketplace.banner_desc_2',
},
{
  title: 'other_marketplace.banner_title_3',
  description: 'other_marketplace.banner_desc_3',
},
{
  title: 'other_marketplace.banner_title_4',
  description: 'other_marketplace.banner_desc_4',
}]
const marketList = [{
  name: 'other_marketplace.shopee',
  code: 'shopee',
},
{
  name: 'other_marketplace.other_market_place',
  code: 'otherMarketPlace',
}]
const otherMarketPlaceDefaultParams = {page: 0, size: 3}

const otherMarketPlaceFileNames = {
  basicInfo: 'Basic_Info.xlsx',
  sales: 'Selling_Info.xlsx',
  shipping: 'Shipping_Info.xlsx',
  media: 'Media.xlsx'
}

const otherMarketPlaceSections = [
  {
    id: 'basicInfo',
    name: 'other_marketplace.basic_info',
    file: { name: '', data: null },
    isEnabled: true,
    isCompleted: false,
    isFileSizeValid: true,
    isExpanded: true,
    currentState: {
      error: false,
      loading: false,
      removable: true
    }
  },
  {
    id: 'sales',
    name: 'other_marketplace.selling_info',
    file: { name: '', data: null },
    isEnabled: false,
    isCompleted: false,
    isFileSizeValid: true,
    isExpanded: false,
    currentState: {
      error: false,
      loading: false,
      removable: true
    }
  },
  {
    id: 'shipping',
    name: 'other_marketplace.shipping_info',
    file: { name: '', data: null },
    isEnabled: false,
    isCompleted: false,
    isFileSizeValid: true,
    isExpanded: false,
    currentState: {
      error: false,
      loading: false,
      removable: true
    }
  },
  {
    id: 'media',
    name: 'other_marketplace.media',
    file: { name: '', data: null },
    isEnabled: false,
    isCompleted: false,
    isFileSizeValid: true,
    isExpanded: false,
    currentState: {
      error: false,
      loading: false,
      removable: true
    }
  }
]

const otherMarketPlaceTrackerCp1 = {
  basicInfo: 'basic_info_select_file',
  sales: 'selling_info_select_file',
  shipping: 'shipping_info_select_file',
  media: 'media_select_file'
}

export { uploadBannerContent, otherMarketPlaceSections, otherMarketPlaceDefaultParams, otherMarketPlaceFileNames, marketList, otherMarketPlaceTrackerCp1 }
