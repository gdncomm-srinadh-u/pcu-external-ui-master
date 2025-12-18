import {mapState} from 'pinia'

import { FFmpeg } from '@ffmpeg/ffmpeg'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {useUploadVideoStore} from '@vue3/store/module/upload-video-store'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliIconSiImage from '@blibli/blue-dls-library-icon/dist/Image'
import BliIconSiUpload from '@blibli/blue-dls-library-icon/dist/Upload'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliIconSiCircleCross from '@blibli/blue-dls-library-icon/dist/CircleCross'
import BliIconSiMediaPlay from '@blibli/blue-dls-library-icon/dist/MediaPlay'
import BliIconSiReload from '@blibli/blue-dls-library-icon/dist/Reload'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliIconSiNotes from '@blibli/blue-dls-library-icon/dist/Notes'
import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import VideoTrim from '@blibli/catalog-ui-components-module.video-trim/dist/components/video-trim/VideoTrim'

import { videoUploadRules, videoConfiguration } from '@vue3/app-constants/video-constants'
import uploadImgService from '@vue3/utils/upload-image-service'
import validationObj from '@vue3/app-constants/validation-object'
import validationService from '@vue3/utils/validation-service'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import commonActions from '@vue3/utils/common-actions'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'
import PhotoGuidelinesTooltipMobile from '@vue3/components/RA-Product/mobile/PhotoGuidelinesTooltipMobile'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import VideoPreviewPopup from '@vue3/components/RA-Product/VideoPreviewPopup'
import uploadVideoService from '@vue3/utils/upload-video-service'

export default {
  name: 'PhotoAndVideo',
  props: ['commonGalleryImages', 'isNeedCorrection', 'vendorNeedCorrectionData', 'pageName'],
  data () {
    return {
      reloadVideoTrimCounter: 0,
      maxCommonImages: 8,
      validator: {
        url: validationObj.nonMandatoryFieldObj.productData.url,
        commonImages: validationObj.commonImages
      },
      mobileValidator: {
        url: {},
        commonImages: [],
        showError: false
      },
      showVideoPreview: false,
      visibleModal: true,
      openPhotoGuidelinesTooltip: false,
      isDlsDialogBoxOpen: false,
      dialogData: {},
      dragImg: false,
      selectedVideoType: 'youtubeUrl',
      previewVideo: null,
      thumbnailUrl: null,
      videoValidations: commonActions.createCopyOfObj(videoUploadRules),
      videoConfigurationInfo: videoConfiguration,
      showVideoEditPopup: false,
      uploadedVideo: null,
      isVideoPreviewOpen: false,
      ffmpegRef: null
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo']),
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getLanguageKey', 'getBusinessPartner', 'getUserDetails']),
    ...mapState(useUploadVideoStore, ['getSignedUrlInfo']),
    allowedImageTypes() {
      return commonActions.getAllowedImageTypes()
    }
  },
  created () {
    if (this.pageName === 'edit' && productDetailStore().getItemSkuInfo.videoUrl) {
      this.selectedVideoType = 'uploadVideo'
      this.previewVideo = commonActions.getVideoAndThumbnailUrl(this.getItemSkuInfo.videoUrl)
      this.thumbnailUrl = commonActions.getVideoAndThumbnailUrl(this.getItemSkuInfo.coverImagePath)
    }
  },
  async mounted () {
    try {
      this.ffmpegRef = new FFmpeg()
      await this.ffmpegRef.load()
      window.ffmpegRef = this.ffmpegRef
    } catch (error) {
      console.warn('FFmpeg initialization failed:', error.message)
      this.ffmpegRef = null
    }
    validationObj.nonMandatoryFieldObj.productData.url = this.validator.url
    validationObj.commonImages = this.validator.commonImages
    this.mobileValidator.url = JSON.parse(JSON.stringify(this.validator.url))
    this.mobileValidator.commonImages = commonActions.deepCopyObjOrArray(this.commonGalleryImages)
  },
  unmounted () {
    this.ffmpegRef.terminate()
  },
  methods: {
    openUploadImagePopup (index) {
      this.$emit('open-upload-image-popup', {isCommonGallery: true, index})
    },
    uploadImage (evt) {
      const files = [...evt.currentTarget.files]
      uploadImgService.uploadImage(files, 300, 300, 4000000, this.uploadImageSuccess, false, false, this.uploadImageFailure)
      this.$nextTick(() => {
        evt.target.value = null // clear so same file can trigger again
      })
    },
    uploadImageSuccess (file) {
      let keyForWebMobile
      if (commonActions.getDeviceType() === 'Web') {
        keyForWebMobile = this.commonGalleryImages
      } else {
        keyForWebMobile = this.mobileValidator.commonImages
      }
      const duplicateImage = keyForWebMobile.filter(item =>
        item.identifier === file.identifier && item.updateCount === file.updateCount
      )
      if (duplicateImage.length) {
        commonActions.showDLSToaster(this, 'danger', this.$t('ra_product.img_errors.same_photo_upload'))
        return false
      }
      if (keyForWebMobile.length < 8) {
        if (keyForWebMobile.length === 0) {
          file.mainImages = true
        }
        file.originalImage = true
        file.commonImage = true
        if (commonActions.getDeviceType() === 'Web') {
          this.$emit('update-common-images', file)
        } else {
          this.addMobileCommonImages(file)
        }
        productFieldTracker.trackFieldBlur('Photo')
      }
      this.madeCorrectionToFields('commonImage')
    },
    uploadImageFailure (imgErrors) {
      this.$emit('upload-img-failure', imgErrors)
    },
    addMobileCommonImages (file) {
      this.mobileValidator.commonImages.push(file)
    },
    toggleWatermarkPopup () {
      this.$emit('toggle-watermark-popup')
    },
    isNeedRevision (fieldName) {
      return this.isNeedCorrection && this.vendorNeedCorrectionData.vendorErrorFields.includes(fieldName)
    },
    isRevised (fieldName) {
      return this.isNeedCorrection && this.vendorNeedCorrectionData.merchantModifiedFields.includes(fieldName)
    },
    madeCorrectionToFields (field) {
      if (this.isNeedCorrection && this.vendorNeedCorrectionData.vendorErrorFields.includes(field)) {
        this.$emit('made-correction-to-fields', field)
      }
    },
    validateUrl () {
      const localValidator = commonActions.getDeviceType() === 'Web' ? this.validator.url : this.mobileValidator.url
      const validationData =
          validationService.validateFieldData('url', localValidator.value, localValidator.validationFun)
      localValidator.isValid = validationData['isValid']
      this.madeCorrectionToFields('url')
    },
    hideVideoPreview () {
      this.showVideoPreview = false
    },
    validateYoutubeUrl () {
      let youtubeUrl = {}
      if (commonActions.getDeviceType() === 'Web') {
        youtubeUrl = {
          value: this.validator.url.value,
          isValid: this.validator.url.isValid
        }
      } else {
        youtubeUrl = {
          value: this.mobileValidator.url.value,
          isValid: this.mobileValidator.url.isValid
        }
      }
      if (youtubeUrl.value) {
        if (youtubeUrl.isValid) {
          flow1Store().validateYoutubeUrl({
            youTubeUrl: youtubeUrl.value,
            successCB: this.validateYoutubeUrlSuccess
          })
        } else {
          this.hideVideoPreview()
          setTimeout(() => {
            this.validator.url.isValid = false
            this.mobileValidator.url.isValid = false
          })
        }
      } else {
        // enter a youtube url, then remove it, video metadata should be removed
        calculateProductScoring.generateProductScore('url', '')
        this.hideVideoPreview()
      }
    },
    validateYoutubeUrlSuccess (data) {
      if (data.valid) {
        this.showVideoPreview = true
        calculateProductScoring.generateProductScore('url', this.validator.url.value)
      } else {
        this.hideVideoPreview()
        setTimeout(() => {
          this.validator.url.isValid = false
          this.mobileValidator.url.isValid = false
          calculateProductScoring.generateProductScore('url', '')
        })
      }
    },
    getYouTubeUrl (url) {
      return commonActions.generateYouTubeUrl(url)
    },
    getImageUrl (image) {
      if (this.isNeedCorrection) {
        return commonActions.getImgPath(image.locationPath, image.activeLocation)
      } else {
        return commonActions.getImgPath(image.locationPath, true)
      }
    },
    openInfoToolTip () {
      this.openPhotoGuidelinesTooltip = true
    },
    closeTooltip () {
      this.openPhotoGuidelinesTooltip = false
    },
    goToPreviousPage () {
      this.dialogData = {
        type: 'alert',
        title: this.$t('ra_product.back_to_previous_page'),
        text: this.$t('ra_product.back_to_previous_page_text'),
        cancelButtonText: this.$t('ra_product.stay_on_this_page'),
        confirmButtonText: this.$t('ra_product.back_to_previous_page'),
        confirmAction: this.closeDialogBox
      }
      this.isDlsDialogBoxOpen = true
    },
    closeDialogBox (data) {
      this.isDlsDialogBoxOpen = false
      if (data.type === 'confirm') {
        this.$emit('close-current-popup', 'photoAndVideoSectionEdit')
      }
    },
    savePhotoAndVideoMobile () {
      if (!this.mobileValidator.commonImages.length) {
        this.mobileValidator.showError = true
      }
      if (this.mobileValidator.url.isValid && this.mobileValidator.commonImages.length) {
        calculateProductScoring.generateProductScore('url', this.mobileValidator.url.value)
        this.$emit('update-common-images', this.mobileValidator.commonImages)
        validationObj.nonMandatoryFieldObj.productData.url = this.mobileValidator.url
        this.$emit('close-current-popup', 'photoAndVideoSectionEdit')
      }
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
    },
    uploadVideo (evt) {
      this.checkVideoValidation(null, false)
      if (evt.target?.files.length) {
        URL.revokeObjectURL(this.uploadedVideo)
        this.uploadedVideo = evt.target?.files[0]
        if (this.uploadedVideo?.type === this.videoConfigurationInfo.TYPE) {
          const tempVideo = document.createElement('video')
          tempVideo.preload = 'metadata' // Ensures metadata like duration is loaded
          tempVideo.src = URL.createObjectURL(this.uploadedVideo)
          tempVideo.onloadedmetadata = () => {
            if (tempVideo.duration < this.videoConfigurationInfo.MIN_DURATION) {
              this.checkVideoValidation('DURATION', false)
            } else if (this.checkResolutionAndMaxSize(tempVideo)) {
              this.checkVideoValidation('MAX_RESOLUTION', false)
            } else if (this.uploadedVideo?.size > this.videoConfigurationInfo.MAX_FILE_SIZE * 1024 * 1024) {
              this.checkVideoValidation('MAX_FILE_SIZE', false)
            } else {
              this.validator.url.isValid = true
              this.getVideoAndThumbnailUploadUrls()
              this.toggleVideoEditPopup()
              this.$refs.videoUpload.value = ''
            }
          }
        } else {
          this.checkVideoValidation('FORMAT', false)
        }
      }
    },
    checkResolutionAndMaxSize (video) {
      return !(video.videoWidth >= this.videoConfigurationInfo.VIDEO_MIN_WIDTH && video.videoWidth <= this.videoConfigurationInfo.VIDEO_MAX_WIDTH && video.videoHeight >= this.videoConfigurationInfo.VIDEO_MIN_HEIGHT && video.videoHeight <= this.videoConfigurationInfo.VIDEO_MAX_HEIGHT)
    },
    resetVideoData () {
      this.previewVideo = null
      this.thumbnailUrl = null
      this.uploadedVideo = null
      this.videoValidations = commonActions.createCopyOfObj(videoUploadRules)
    },
    removeVideo () {
      useUploadVideoStore().signedUrlInfo = {}
      if (this.pageName === 'edit') {
        this.emitVideoUpdated(Boolean(this.getItemSkuInfo.videoUrl))
      }
      this.resetVideoData()
    },
    emitVideoUpdated (value) {
      this.$emit('is-video-updated', value)
    },
    resetPreviouslySelectedValue () {
      this.validator.url.isValid = true
      if (this.selectedVideoType === 'youtubeUrl') {
        this.removeVideo()
      } else {
        this.validator.url.value = ''
      }
    },
    getVideoAndThumbnailUploadUrls () {
      if (!Object.keys(useUploadVideoStore().getSignedUrlInfo).length) {
        useCommonStore().mutateTextLoader(true)
        useUploadVideoStore().getVideoUploadUrl({
          requestBody: {
            clientId: 'bsc',
            source: 'video',
            ownerCode: this.getBusinessPartner.businessPartnerCode,
            compression: this.videoConfigurationInfo.COMPRESSION,
            videoName: uploadVideoService.sanitizeVideoName(this.uploadedVideo.name)
          },
          vm: this
        })
      }
    },
    checkVideoValidation (key, value) {
      this.resetVideoData()
      this.validator.url.isValid = value
      if (key) {
        this.videoValidations[key].isValid = value
      }
    },
    async saveProcessedVideo (data) {
      if (new Date(useUploadVideoStore().getSignedUrlInfo.expiresAt) < new Date()) {
        useUploadVideoStore().signedUrlInfo = {}
        this.getVideoAndThumbnailUploadUrls()
      }
      // Revoke the previous object URL
      URL.revokeObjectURL(this.previewVideo)
      URL.revokeObjectURL(this.thumbnailUrl)
      this.previewVideo = data.videoUrl
      this.thumbnailUrl = data.thumbnailUrl
      this.reloadVideoTrimCounter++
      const uploadedVideo = await uploadVideoService.getFileDataFromObjectURL(this.previewVideo)
      const thumbnailFile = await uploadVideoService.getFileDataFromObjectURL(this.thumbnailUrl)
      this.emitVideoUpdated(true)
      useCommonStore().mutateTextLoader(true)
      await useUploadVideoStore().uploadVideoToSignedUrl(uploadedVideo)
      await useUploadVideoStore().uploadThumbnailToSignedUrl(thumbnailFile)
      useCommonStore().mutateTextLoader(false)
      this.toggleVideoEditPopup()
    },
    toggleVideoEditPopup () {
      this.showVideoEditPopup = !this.showVideoEditPopup
    },
    toggleVideoPreviewPopup () {
      this.isVideoPreviewOpen = !this.isVideoPreviewOpen
    }
  },
  components: {
    BliIconSiImage,
    BliBanner,
    BliField,
    BliTextField,
    BliIconSiUpload,
    BliIconSiAlert,
    BliIconSiCircleCheck,
    BliBadge,
    BliIconSiNotes,
    BliIconSiCircleCross,
    BliIconSiMediaPlay,
    BliIconSiReload,
    BliRadio,
    PhotoGuidelinesTooltipMobile,
    DlsDialogBox,
    VideoTrim,
    VideoPreviewPopup
  }
}
