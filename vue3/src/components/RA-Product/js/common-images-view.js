import {mapState} from 'pinia'

import {productDetailStore} from '@vue3/store/module/product-detail-store'

import commonAction from '@vue3/utils/common-actions'
import validationService from '@vue3/utils/validation-service'

import BliIconSiImage from '@blibli/blue-dls-library-icon/dist/Image'
import BliIconSiMediaPlay from '@blibli/blue-dls-library-icon/dist/MediaPlay'
import VideoPreviewPopup from '@vue3/components/RA-Product/VideoPreviewPopup'

export default {
  name: 'commonImagesView',
  data () {
    return {
      validUrlForPreview: null,
      isVideoPreviewPopup: false
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo'])
  },
  mounted () {
    this.getYouTubeUrl(this.getItemSkuInfo.url)
  },
  methods: {
    getImageUrl (image) {
      return commonAction.getImgPath(image.locationPath, true)
    },
    getYouTubeUrl (url) {
      if (url && this.validateUrl(url)) {
        this.validUrlForPreview = commonAction.generateYouTubeUrl(url)
      }
    },
    validateUrl (urlValue) {
      return validationService.validateFieldData('url', urlValue, 'validUrl')['isValid']
    },
    getVideoThumbnailUrl (videoUrl) {
      return commonAction.getVideoAndThumbnailUrl(videoUrl)
    },
    toggleVideoPreviewPopup () {
      this.isVideoPreviewPopup = !this.isVideoPreviewPopup
    }
  },
  components: {
    BliIconSiImage,
    BliIconSiMediaPlay,
    VideoPreviewPopup
  }
}
