import {mapState} from 'pinia'
import uploadImgService from '@vue3/utils/upload-image-service'
import commonAction from '@vue3/utils/common-actions'

import BliIconSiImage from '@blibli/blue-dls-library-icon/dist/Image'
import BliIconSiUpload from '@blibli/blue-dls-library-icon/dist/Upload'

import {productDetailStore} from '@vue3/store/module/product-detail-store'


export default {
  name: 'ImageList',
  props: ['imgArray', 'isUploadAllowed', 'selectedImgIndex', 'isVariantImages', 'previewImages', 'pageName', 'isNeedCorrection'],
  data () {
    return {
      maxImageCount: 8,
      dragImg: false
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo']),
    allowedImageTypes() {
      return commonAction.getAllowedImageTypes()
    }
  },
  methods: {
    uploadImage (evt) {
      // key and name to be updated
      const files = [...evt.currentTarget.files]
      uploadImgService.uploadImage(files, 300, 300, 4000000, this.uploadImageSuccess, false, false, this.uploadImageFailure)
      this.$nextTick(() => {
        evt.target.value = null // clear so same file can trigger again
      })
    },
    uploadImageSuccess (file) {
      const duplicateImage = this.imgArray.filter(item => (item.identifier === file.identifier && item.updateCount === file.updateCount))
      if (duplicateImage.length) {
        commonAction.showDLSToaster(this, 'danger', this.$t('ra_product.img_errors.same_photo_upload'))
        return false
      }
      if (this.imgArray.length < 8) {
        if (this.imgArray.length === 0) {
          file.mainImages = true
        }
        file.originalImage = true
        file.commonImage = !this.isVariantImages
        this.$emit('updload-img-success', file)
      } else {
        commonAction.showDLSToaster(this, 'danger', this.$t('ra_product.max_photo_error'))
      }
    },
    uploadImageFailure (imgErrors) {
      this.$emit('upload-img-failure', imgErrors)
    },
    updatePreviewImg (index) {
      this.$emit('update-preview-img', {index, isVariantImages: this.isVariantImages})
    },
    getImageUrl (image) {
      if (this.isNeedCorrection) {
        return commonAction.getImgPath(image.locationPath, image.activeLocation)
      } else {
        return commonAction.getImgPath(image.locationPath, true)
      }
    },
    checkIsImageActive (index) {
      return this.selectedImgIndex === (index - 1) && this.previewImages
    },
    allowDrop () {
      this.dragImg = true
    },
    handleLeave () {
      this.dragImg = false
    },
    handleDrop (evt) {
      uploadImgService.uploadImage(evt.dataTransfer.files, 300, 300, 4000000, this.uploadImageSuccess, false, false, this.uploadImageFailure)
      this.dragImg = false
    }
  },
  components: {
    BliIconSiImage,
    BliIconSiUpload
  }
}
