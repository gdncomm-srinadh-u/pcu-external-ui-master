import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import uploadImageService from '@vue3/utils/upload-image-service'
import { Cropper } from 'vue-advanced-cropper'
import 'vue-advanced-cropper/dist/style.css'
import { mimeToExt } from '@vue3/app-constants/image-types'

export default {
  name: 'CropPhotoPopup',
  props: ['imgArrDetails', 'previewImgIndex'],
  data () {
    return {
      deletedImage: {},
      visibleModal: true,
			cropImg: null
    }
  },
  created () {
    this.cropImg = this.imgArrDetails[this.previewImgIndex].src
  },
  methods: {
    croppedImgResult ({coordinates, canvas}) {
      // preserve the original MIME type
      const originalType = this.imgArrDetails[this.previewImgIndex]?.file ? this.imgArrDetails[this.previewImgIndex].file.type : this.getImageFileType(this.imgArrDetails[this.previewImgIndex].src)
      this.cropImg = canvas.toDataURL(originalType)
    },
    getImageFileType (src) {
      const match = src.match(/^data:image\/(\w+);base64,/)
      return match ? `image/${match[1].toLowerCase()}` : 'image/jpg'
    },
    closeCropPopup (src) {
      this.$emit('close-crop-popup', this.deletedImage, src)
    },
    removeOriginalImageAfterCrop (index) {
      if (this.imgArrDetails[index].locationPath) {
        this.imgArrDetails[index].markForDelete = true
        this.imgArrDetails[index].mainImages = false
        this.imgArrDetails[index].reviewType = 'update'
        this.deletedImage = this.imgArrDetails[index]
      }
      this.imgArrDetails.splice(index, 1)
    },
    saveImages () {
      const src = this.cropImg
      let fileName = ''
      const originalType = this.imgArrDetails[this.previewImgIndex]?.file ? this.imgArrDetails[this.previewImgIndex].file.type : this.getImageFileType(this.imgArrDetails[this.previewImgIndex].src)
      // Determine extension from MIME type
      const ext = mimeToExt[originalType]
      if (this.imgArrDetails[this.previewImgIndex].name) {
        fileName = `${this.imgArrDetails[this.previewImgIndex].name}.${ext}`
      } else if (this.imgArrDetails[this.previewImgIndex].locationPath) {
        const splitNameArray = this.imgArrDetails[this.previewImgIndex].locationPath.split('/')
        fileName = splitNameArray[splitNameArray.length - 1]
      } else {
        // no action
      }
      const file = uploadImageService.dataURItoBlob(src, originalType, (!fileName || fileName === 'undefined') ? `cropped-image.${ext}` : fileName)
      const croppedImg = {
        file,
        src,
        locationPath: '',
        reviewType: 'new',
        updateCount: (this.imgArrDetails[this.previewImgIndex].updateCount || 0) + 1,
        identifier: `${file.name}*${file.lastModified}*${file.size}`,
        markForDelete: false,
        mainImages: this.imgArrDetails[this.previewImgIndex].mainImages,
        commonImage: this.imgArrDetails[this.previewImgIndex].commonImage,
        name: (!fileName || fileName === 'undefined') ? `${new Date()}_cropped-image.${ext}` : `${new Date()}_${fileName}`,
        sequence: 0
      }
      if (this.imgArrDetails[this.previewImgIndex].locationPath) {
        this.removeOriginalImageAfterCrop(this.previewImgIndex)
        this.imgArrDetails.push(croppedImg)
      } else {
        this.imgArrDetails[this.previewImgIndex].file = file
        this.imgArrDetails[this.previewImgIndex].src = src
        this.imgArrDetails[this.previewImgIndex].type = 'new'
        // clearing location path to generate new in case of crop image to reflect new image
        this.imgArrDetails[this.previewImgIndex].locationPath = ''
        if (this.imgArrDetails[this.previewImgIndex].updateCount) {
          ++this.imgArrDetails[this.previewImgIndex].updateCount
        } else {
          this.imgArrDetails[this.previewImgIndex].updateCount = 1
        }
      }
      this.closeCropPopup(croppedImg.src)
    }
  },
  components: {
    Cropper,
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    uploadImageService,
  }
}
