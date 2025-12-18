import {mapState} from 'pinia'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiChevronLeft from '@blibli/blue-dls-library-icon/dist/ChevronLeft'
import BliIconSiChevronRight from '@blibli/blue-dls-library-icon/dist/ChevronRight'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliIconSiImage from '@blibli/blue-dls-library-icon/dist/Image'
import BliIconSiDelete from '@blibli/blue-dls-library-icon/dist/Delete'
import BliIconSiCrop from '@blibli/blue-dls-library-icon/dist/Crop'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

import {productDetailStore} from '@vue3/store/module/product-detail-store'

import ImageList from '@vue3/components/RA-Product/ImageList'
import CropPhotoPopup from '@vue3/components/RA-Product/CropPhotoPopup'
import commonAction from '@vue3/utils/common-actions'
import validationObj from '@vue3/app-constants/validation-object'
import downloadImageService from '@vue3/utils/download-image.service'
import PhotoGuidelinesTooltipMobile from '@vue3/components/RA-Product/mobile/PhotoGuidelinesTooltipMobile'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import CropPhotoMobile from '@vue3/components/RA-Product/mobile/CropPhotoMobile'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'

export default {
  name: 'PhotoGalleryPopup',
  props: ['galleryPopupData', 'isWatermarkPopupOpen', 'pageName', 'vendorNeedCorrectionMap', 'vendorNeedCorrectionData', 'isNeedCorrection', 'originalMainImage'],
  data () {
    return {
      visibleModal: true,
      imgArrDetails: commonAction.deepCopyObjOrArray(this.galleryPopupData),
      previewImgIndex: this.galleryPopupData?.isCommonGallery ? this.galleryPopupData?.index || 0 : 0,
      previewImg: {},
      previewVariantImages: true,
      isCropPhotoOpen: false,
      isCommonImagesUpdated: false,
      isVariantImageUpdated: false,
      variantItemSku: this.galleryPopupData.variantItemSku,
      validator: validationObj.productItems,
      l4Images: [],
      l4CommonImages: [],
      updateImagePreview: 0,
      updateImageListKeys: 0,
      deletedCommonImages: [],
      deletedVariantImage: {
        variantIndex: '',
        variantItemSku: '',
        images: []
      },
      productName: validationObj.productInfo.productName.value,
      openPhotoGuidelinesTooltip: false,
      isDlsDialogBoxOpen: false
    }
  },
  watch: {
    isWatermarkPopupOpen () {
      this.visibleModal = !this.isWatermarkPopupOpen
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo']),
    getVariantImages () {
      return this.imgArrDetails.variantImages[this.imgArrDetails.index].images || []
    },
    getCommonImages () {
      if (this.galleryPopupData.isCommonGallery) {
        if (this.pageName === 'flow2') {
          this.getImageSrc(this.imgArrDetails.commonImages)
        }
        return this.imgArrDetails.commonImages
      } else {
        const imagesData = this.imgArrDetails.variantImages[this.imgArrDetails.index]
        if (imagesData?.images?.length) {
          for (let i = 0; i < imagesData.images.length; i++) {
            if (imagesData.images[i].mainImages) {
              imagesData?.common.map(image => {
                if (image.mainImages) {
                  image.mainImages = false
                }
                return image
              })
              break
            }
          }
        }
        return this.imgArrDetails.variantImages[this.imgArrDetails.index].common || []
      }
    },
    getAllVariantImages () {
      return this.imgArrDetails.variantImages || []
    }
  },
  created () {
    this.init()
  },
  methods: {
    init () {
      if (this.galleryPopupData.isCommonGallery ||
        (this.imgArrDetails.variantImages[this.galleryPopupData.index] && !this.imgArrDetails.variantImages[this.galleryPopupData.index].images.length)) {
        this.previewVariantImages = false
      }
      if (!this.galleryPopupData.isCommonGallery && !this.imgArrDetails.variantImages[this.imgArrDetails.index]) {
        this.imgArrDetails.variantImages[this.imgArrDetails.index] = {images: [], common: []}
      }
      if (this.pageName === 'edit' || this.pageName === 'flow2' || this.isNeedCorrection) {
        this.separateImages()
      } else {
        const previewGalleryImg = this.getSelectedImgList()
        this.previewImg = previewGalleryImg[this.previewImgIndex]
      }
    },
    separateImages () {
      if (this.galleryPopupData.isCommonGallery) {
        const itemDetail = validationObj.commonImages.images
        this.previewImg =  validationObj.commonImages.images[this.previewImgIndex]
        this.getImageSrc(itemDetail)
      } else {
        if (this.pageName === 'flow2') {
          this.imgArrDetails.variantImages[this.galleryPopupData.index].common = this.imgArrDetails.commonImages
        }
        this.l4CommonImages = this.imgArrDetails.variantImages[this.galleryPopupData.index].common
        this.l4Images = this.imgArrDetails.variantImages[this.galleryPopupData.index].images
        this.previewImg = this.l4Images.length ? this.l4Images[0] : this.l4CommonImages[0]
        const variantItemSku = this.imgArrDetails.variantImages[this.imgArrDetails.index]['variantItemSku']
        this.imgArrDetails.variantImages[this.imgArrDetails.index] = {images: this.l4Images, common: this.l4CommonImages, variantItemSku}
        this.getImageSrc(this.l4Images, true)
      }
    },
    getImageUrl (image) {
      if (this.isNeedCorrection) {
        return commonAction.getImgPath(image.locationPath, image.activeLocation)
      } else {
        return commonAction.getImgPath(image.locationPath, true)
      }
    },
    getImageSrc (images, isL4Image) {
      images.map(async (item, index) => {
        if (!item.src) {
          try {
            const url = this.getImageUrl(item)
            if (isL4Image && index === this.previewImgIndex) {
              this.previewImg.src = await downloadImageService.getImageDataUrl(url)
              this.updateImagePreview++
            }
            images[index].src = await downloadImageService.getImageDataUrl(url)
            this.updateImageListKeys++
          } catch (error) {
            console.error('Error while downloading image ', error)
          }
        }
      })
    },
    getSelectedImgList () {
      if (this.previewVariantImages) {
        if (this.getVariantImages.length) {
          return this.getVariantImages
        } else {
          return this.getCommonImages
        }
      }
      return this.getCommonImages
    },
    closeGalleryPopup () {
      this.visibleModal = false
      this.$emit('close-gallery-popup')
    },
    uploadImgSuccess (file) {
      productFieldTracker.trackFieldBlur('Photo')
      if (this.galleryPopupData.isCommonGallery) {
        this.imgArrDetails.commonImages.push(file)
        this.isCommonImagesUpdated = true
        const newlyAddedIndex = this.imgArrDetails.commonImages.length - 1
        this.updatePreviewImg({index: newlyAddedIndex, isVariantImages: false})
      } else {
        if (!this.imgArrDetails.variantImages[this.imgArrDetails.index]) {
          this.imgArrDetails.variantImages[this.imgArrDetails.index] = {images: [], common: []}
        }
        this.imgArrDetails.variantImages[this.imgArrDetails.index].images.push(file)
        this.isVariantImageUpdated = true
        const lastIndex = this.imgArrDetails.variantImages[this.imgArrDetails.index].images.length
        this.updatePreviewImg({index: lastIndex - 1, isVariantImages: true})
      }
      this.imgArrDetails = commonAction.deepCopyObjOrArray(this.imgArrDetails)
    },
    uploadImgFailure (imgErrors) {
      this.$emit('upload-img-failure', imgErrors)
    },
    updatePreviewImg (imgData) {
      this.previewImgIndex = imgData.index
      this.previewVariantImages = imgData.isVariantImages
      const imgArr = this.getSelectedImgList()
      this.previewImg = imgArr && imgArr[this.previewImgIndex]
    },
    updateMainImage () {
      const imgArr = this.getSelectedImgList()
      if (!imgArr[this.previewImgIndex].mainImages) {
          for (let img of imgArr) {
            if (this.pageName === 'edit' && img.mainImages) {
              img['reviewType'] = 'update'
            }
          img.mainImages = false
        }
        imgArr[this.previewImgIndex].mainImages = true
        this.previewImg = imgArr && imgArr[this.previewImgIndex]
        if (this.pageName === 'edit') {
          if (imgArr[this.previewImgIndex].locationPath && imgArr[this.previewImgIndex].locationPath !== this.originalMainImage.locationPath) {
            imgArr[this.previewImgIndex]['reviewType'] = 'update'
          } else if (imgArr[this.previewImgIndex].locationPath && imgArr[this.previewImgIndex].locationPath === this.originalMainImage.locationPath) {
            imgArr[this.previewImgIndex]['reviewType'] = null
          } else {
            imgArr[this.previewImgIndex]['reviewType'] = 'new'
          }
        }
        if (!this.imgArrDetails.isCommonGallery) {
          this.isVariantImageUpdated = true
          this.removeOldMainImage()
          this.checkMainImageUpdatedFlag(imgArr[this.previewImgIndex])
          commonAction.showDLSToaster(this, 'success', this.$t('ra_product.main_photo_success'))
        } else {
          this.isCommonImagesUpdated = true
          this.removeMainImageFromAllVariants()
          commonAction.showDLSToaster(this, 'success', this.$t('ra_product.main_product_photo_success'))
        }
      }
    },
    removeMainImageFromAllVariants () {
      const allVariantsData = this.getAllVariantImages
      for (let variant of allVariantsData) {
        for (let img of variant.images) {
          img.mainImages = false
          img['reviewType'] = null
        }
      }
      for (let value of this.validator) {
        value['mainImageChanged'] = false
      }
    },
    removeOldMainImage () {
      let imgArr = this.getVariantImages
      if (this.previewVariantImages) {
        imgArr = this.getCommonImages
      }
      for (let img of imgArr) {
        if (this.pageName === 'edit' && img?.locationPath === this.originalMainImage?.locationPath) {
          img['reviewType'] = 'update'
        }
        img.mainImages = false
      }
    },
    checkMainImageUpdatedFlag (newMainImg) {
      const defaultMainImage = this.imgArrDetails.commonImages.find(img => img.mainImages)
      if (this.pageName !== 'edit') {
        this.validator[this.imgArrDetails.index]['mainImageChanged'] = !defaultMainImage || (defaultMainImage.identifier !== newMainImg.identifier)
      } else {
        this.validator[this.imgArrDetails.index]['mainImageChanged'] = true
      }
    },
    deleteImage () {
      const imgArr = this.getSelectedImgList()
      if (!imgArr[this.previewImgIndex].mainImages) {
        if (this.pageName === 'edit' && !imgArr[this.previewImgIndex].identifier) {
          if (this.galleryPopupData.isCommonGallery) {
            imgArr[this.previewImgIndex]['markForDelete'] = true
            imgArr[this.previewImgIndex]['reviewType'] = 'update'
            this.deletedCommonImages.push(imgArr[this.previewImgIndex])
            this.isCommonImagesUpdated = true
          } else {
            this.deletedVariantImage.variantIndex = this.galleryPopupData.index
            this.deletedVariantImage.variantItemSku = this.galleryPopupData.variantItemSku
            let tempDeletedVariantImage = imgArr[this.previewImgIndex]
            tempDeletedVariantImage = JSON.parse(JSON.stringify(tempDeletedVariantImage))
            tempDeletedVariantImage['markForDelete'] = true
            tempDeletedVariantImage['reviewType'] = 'update'
            this.deletedVariantImage.images.push(tempDeletedVariantImage)
            this.isVariantImageUpdated = true
          }
        }
        imgArr.splice(this.previewImgIndex, 1)
        if (!imgArr[this.previewImgIndex]) {
          this.previewImgIndex--
        }
        this.previewImg = this.galleryPopupData.isCommonGallery ? this.imgArrDetails.commonImages[this.previewImgIndex]
          : this.imgArrDetails.variantImages[this.imgArrDetails.index].images[this.previewImgIndex]
      } else {
        commonAction.showDLSToaster(this, 'danger', this.$t('ra_product.main_photo_error'))
      }
    },
    toggleCropPhotoPopup (deletedImageObj, src) {
      this.isCropPhotoOpen = !this.isCropPhotoOpen
      if (commonAction.getDeviceType() !== 'Web' && this.isCropPhotoOpen) {
        this.$router.push({
          query: {
            ...this.$route.query,
            subSection: 'crop-photo'
          }
        })
      }
      if (src) {
        this.previewImg.src = src
      }
      if (!this.isCropPhotoOpen && deletedImageObj && Object.keys(deletedImageObj).length) {
        if (this.galleryPopupData.isCommonGallery) {
          this.previewImgIndex = this.imgArrDetails.commonImages.length - 1
          this.deletedCommonImages.push(deletedImageObj)
          this.isCommonImagesUpdated = true
        } else {
          this.deletedVariantImage.variantItemSku = this.galleryPopupData.variantItemSku
          this.previewImgIndex = this.imgArrDetails.variantImages[this.imgArrDetails.index].images.length - 1
          this.deletedVariantImage.images.push(deletedImageObj)
          this.isVariantImageUpdated = true
        }
      }
    },
    toggleWatermarkPopup () {
      this.$emit('toggle-watermark-popup')
    },
    isNeedRevision (fieldName) {
      return this.isNeedCorrection && this.vendorNeedCorrectionData.vendorErrorFields.includes(fieldName)
    },
    saveImages (isClosePopup, index, futureIndex = 0) {
      this.$emit('save-images', {
        isClosePopup,
        index,
        futureIndex,
        isCommonImagesUpdated: this.isCommonImagesUpdated,
        isVariantImageUpdated: this.isVariantImageUpdated,
        imgArrDetails: this.imgArrDetails,
        deletedCommonImages: this.deletedCommonImages,
        deletedVariantImages: this.deletedVariantImage
      })
    },
    triggerAction (action) {
      if (action === 'back') {
        this.dialogData = {
          type: 'alert',
          title: this.$t('ra_product.back_to_previous_page'),
          text: this.$t('ra_product.back_to_previous_page_text'),
          cancelButtonText: this.$t('ra_product.stay_on_this_page'),
          confirmButtonText: this.$t('ra_product.back_to_previous_page'),
          confirmAction: this.closeDialogBox
        }
        this.isDlsDialogBoxOpen = true
      } else if (action === 'info') {
        this.openPhotoGuidelinesTooltip = true
      } else {
        // Do nothing
      }
    },
    closeDialogBox (data) {
      this.isDlsDialogBoxOpen = false
      if (data.type === 'confirm') {
        this.$emit('close-photo-gallery-popup')
      }
    },
    closeTooltip () {
      this.openPhotoGuidelinesTooltip = false
    }
  },
  components: {
    BliModal,
    BliTooltip,
    ImageList,
    CropPhotoPopup,
    PhotoGuidelinesTooltipMobile,
    DlsDialogBox,
    CropPhotoMobile,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliIconSiChevronLeft,
    BliIconSiChevronRight,
    BliIconSiCircleInfo,
    BliIconSiImage,
    BliBanner,
    BliIconSiDelete,
    BliIconSiCrop
  }
}
