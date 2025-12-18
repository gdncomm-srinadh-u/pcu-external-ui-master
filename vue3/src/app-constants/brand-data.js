const brandData = {
  page: 0,
  size: 100,
  searchFlag: false,
  value: '',
  addBrandPopUpFlags: {
    showAddBrandComponent: false,
    showBrandListComponent: false
  },
  availableBrands: {
    brandListSearchValue: '',
    page: 1,
    size: 10,
    markForDelete: false
  },
  brand: {
    brandName: '',
    brandDescription: '',
    imageLogo: null,
    profileBanner: null
  },
  newBrandRequest: false,
  brandCharacterLimit: 1
}

export default brandData
