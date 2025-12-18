import i18n from '@vue3/i18n'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import validationObj from '@vue3/app-constants/validation-object'
import commonActions from '@vue3/utils/common-actions.js'
import { useCommonStore } from '@vue3/store/module/common-store'
import { mimeToExt, defaultAllowedImageTypes, extToMime } from '@vue3/app-constants/image-types'

let maxSequenceCount = 0
let pageName = ''

function uploadImage (uploadedImageFile, validWidth, validHeight, validSize, callBack, key, flag, errorCB, isProductEdit) {
  const localeObj = i18n.global.messages.value[i18n.global.locale.value]
  // Get allowed types from feature switch
  let allowedTypes = [...defaultAllowedImageTypes]
  const featureSwitch = useCommonStore().getFeatureSwitchData
  // Use validImageExtension from feature switch if available
  if (featureSwitch && featureSwitch.validImageExtension) {
    allowedTypes = featureSwitch.validImageExtension.split(',')
      .map(ext => ext.toLowerCase())
      .map(ext => extToMime[ext] || ext)
      .filter(Boolean)
  }
  for (let i = 0; i < uploadedImageFile.length; i++) {
    const imageFile = uploadedImageFile[i]
    const reader = new FileReader()
    reader.onload = (function (imageFile) {
      return function (evt) {
        const image = new Image()
        image.name = uploadedImageFile[i].name
        image.src = evt.target.result
        image.onload = function () {
          const imageErrors = []
          if (image.width < validWidth || image.height < validHeight) {
            imageErrors.push(`${localeObj['ra_product'].img_errors.min_dimension}`)
          }
          if (validSize !== 0 && uploadedImageFile[i].size > validSize) {
            imageErrors.push(`${localeObj['ra_product'].img_errors.photo_size}${validSize / 1000000} MB.`)
          }
          if (!uploadedImageFile[i].type || !allowedTypes.includes(uploadedImageFile[i].type)) {
            imageErrors.push(localeObj['ra_product'].img_errors.format)
          }
          if (imageErrors.length) {
            errorCB && errorCB(imageErrors)
          } else {
            const imageData = {
              name: image.name,
              width: image.width,
              height: image.height,
              file: uploadedImageFile[i],
              src: image.src,
              markForDelete: false,
              sequence: 0,
              type: 'new',
              identifier: image.name + '*' + image.width + '*' + image.height,
              updateCount: 0,
              generatedItemName: flag
            }
            isProductEdit ? imageData.mainImage = false : imageData.mainImages = false
            callBack(imageData, key, flag)
          }
        }
      }
    })(imageFile)
    reader.readAsDataURL(imageFile)
  }
}

function dataURItoBlob (dataURI, type, fileName) {
  const byteString = atob(dataURI.split(',')[1])
  const ab = new ArrayBuffer(byteString.length)
  const ia = new Uint8Array(ab)
  // used to convert the base64 string into binary data for the Blob
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i)
  }
  const bb = new Blob([ab], {
    type: type
  })
  const file = new File([bb], fileName, {
    type: type,
    lastModified: Date.now()
  })
  return file
}

const getAllImagesByIndexes = function (startIndex, endIndex) {
  const variantList = commonActions.deepCopyObjOrArray(validationObj.productItems)
  let imagesArr = []
  for (let i = startIndex; i < endIndex; i++) {
    imagesArr = [...imagesArr, ...variantList[i].Images]
  }
  return imagesArr
}

const generateUniqueImageArr = function (productCode) {
  let uniqueImageArr = []
  let imagesArr = getAllImagesByIndexes(0, validationObj.productItems.length)
  imagesArr = [...imagesArr, ...validationObj.commonImages.images]
  const findDuplicateImages = new Set()
  uniqueImageArr = imagesArr.filter((item) => {
    const duplicate = findDuplicateImages.has(item.identifier + item.updateCount + item.locationPath)
    findDuplicateImages.add(item.identifier + item.updateCount + item.locationPath)
    return !duplicate
  })
  if (flow1Store().getIsExistingProduct) {
    getMaxSequenceCount(uniqueImageArr)
  }
  uniqueImageArr = generateLocationPathForImages(uniqueImageArr, productCode)
  updateLocatinpathInVariantList(uniqueImageArr)
  return uniqueImageArr
}

const setSequenceAndRequestForUniqueImages = function (productItemResponses) {
  const productItems = productItemResponses
  for (let i = 0; i < productItems.length; i++) {
    getMaxSequenceCount(productItems[i])
  }
}

const removeDuplicateUploadedImages = function (itemResponse, prop) {
  return itemResponse.filter((imgItem, position, arr) => arr.map(mapObj => !mapObj.locationPath &&
    mapObj[prop]).indexOf(imgItem[prop]) === position)
}

const generateUniqueImageArrForEdit = function () {
  let uniqueImageArr = []
  pageName = 'edit'
  let imageArray = getAllImagesByIndexes(0, validationObj.productItems.length)
  imageArray = [...imageArray, ...validationObj.commonImages.images]
  uniqueImageArr = removeDuplicateUploadedImages(imageArray, 'name')
  if (uniqueImageArr.length) {
    setSequenceAndRequestForUniqueImages(uniqueImageArr)
    uniqueImageArr = generateLocationPathForImages(uniqueImageArr)
  }
  return uniqueImageArr
}

const generateUniqueImageArrForEditVariant = function () {
  let uniqueImageArr = []
  pageName = 'edit'
  const imageArray = getAllImagesByIndexes(0, validationObj.productItems.length)
  uniqueImageArr = removeDuplicateUploadedImages(imageArray, 'name')
  if (uniqueImageArr.length) {
    setSequenceAndRequestForUniqueImages(uniqueImageArr)
    uniqueImageArr = generateLocationPathForImages(uniqueImageArr)
  }
  return uniqueImageArr
}

const checkImageValidityAsPerFlow = function (image) {
  if (pageName === 'edit') {
    return !!image.originalImage
  } else {
    return true
  }
}

const getMaxSequenceCount = function (arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].locationPath && arr[i].locationPath.includes('full') && checkImageValidityAsPerFlow(arr[i])) {
      let sequenceFromLocationPath = arr[i].locationPath.split('full')
      sequenceFromLocationPath = sequenceFromLocationPath[sequenceFromLocationPath.length - 1].split('.')
      if (parseInt(sequenceFromLocationPath[0]) > maxSequenceCount) {
        maxSequenceCount = parseInt(sequenceFromLocationPath[0], 10)
      }
    }
  }
}

const generateLocationPathForImages = function (arr, productCode) {
  for (let i = 0; i < arr.length; i++) {
    const originalFile = arr[i].file
    const originalType = originalFile?.type 
    const ext = mimeToExt[originalType] 
    let originalName = originalFile?.name || `cropped-image.${ext}`
    const mimeType = Object.keys(mimeToExt).find(key => mimeToExt[key] === ext)
    if ((flow1Store().getIsExistingProduct || pageName === 'edit') && !flow1Store().getIsDuplicateProduct) {
      if (!arr[i].locationPath || (arr[i].type === 'new' && compareProductCodes(arr[i].locationPath, productCode))) {
        arr[i].file = dataURItoBlob(arr[i].src, mimeType, originalName)
        arr[i].locationPath = generateImageName(maxSequenceCount, arr[i].file)
      }
    } else {
      arr[i].file = dataURItoBlob(arr[i].src, mimeType, originalName)
      arr[i].locationPath = generateImageName(maxSequenceCount, arr[i].file, productCode)
    }
    maxSequenceCount = maxSequenceCount + 1
  }
  return arr
}
const compareProductCodes = function (locationPath, newProductCode) {
  if (locationPath) {
    const pathParts = locationPath.split('/')
    return pathParts[0] !== newProductCode
  }
  return false
}

const updateLocatinpathInVariantList = function (arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < validationObj.productItems.length; j++) {
      for (let k = 0; k < validationObj.productItems[j].Images.length; k++) {
        const itemImage = validationObj.productItems[j].Images[k]
        if (itemImage.identifier === arr[i].identifier &&
          itemImage.updateCount === arr[i].updateCount) {
          // get old product code and new old product code
          let oldProductCode
          if (itemImage.locationPath) {
            oldProductCode = itemImage.locationPath.split('/')[0]
          }
          const newProductCode = arr[i].locationPath.split('/')[0]
          if (!itemImage.locationPath || (oldProductCode !== newProductCode)) {
            itemImage.locationPath = arr[i].locationPath
          }
        }
      }
    }
    const commonImages = validationObj.commonImages.images
    for (let index = 0; index < commonImages.length; index++) {
      if (commonImages[index].identifier === arr[i].identifier &&
        commonImages[index].updateCount === arr[i].updateCount) {
        let oldProductCode
        if (commonImages[index].locationPath) {
          oldProductCode = commonImages[index].locationPath.split('/')[0]
        }
        const newProductCode = arr[i].locationPath.split('/')[0]
        if (!commonImages[index].locationPath || (oldProductCode !== newProductCode)) {
          commonImages[index].locationPath = arr[i].locationPath
        }
      }
    }
  }
}

const generateImageName = function (i, file, productCode) {
  const hashKey = commonActions.createHash(Math.floor(Math.random() * new Date().getTime()))
  const ext = mimeToExt[file.type]
  let fileName = `${validationObj.productInfo.brand.value
    .replace(/[^a-zA-Z0-9 ]/g, '-')
    .replace(/\s/g, '_')}_${validationObj.productInfo.productName.value
    .replace(/[^a-zA-Z0-9 ]/g, '-')
    .replace(/\s/g, '_')}_full${(i < 9 ? '0' + (i + 1) : (i + 1))}_${hashKey}.${ext}`
  fileName = fileName.toLowerCase()
  if (pageName === 'edit' && !flow1Store().getIsDuplicateProduct) {
    return `${productDetailStore().getItemSkuInfo.productCode}/${fileName}`
  } else {
    return `${flow1Store().getProductCode|| productCode}/${fileName}`
  }
}

const uploadImageService = {
  uploadImage,
  dataURItoBlob,
  generateUniqueImageArr,
  generateUniqueImageArrForEdit,
  generateUniqueImageArrForEditVariant
}

export default uploadImageService
