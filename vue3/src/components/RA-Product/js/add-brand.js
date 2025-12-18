import {mapState} from 'pinia'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import brandObj from '@vue3/app-constants/brand-data'
import uploadImgService from '@vue3/utils/upload-image-service'
import commonActions from '@vue3/utils/common-actions.js'
import sanitize from '@vue3/directives/sanitize'
import formTrackerData from '@vue3/utils/form-trackers-data.js'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'

import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliTextArea from '@blibli/blue.text-area/dist/text-area/blue/TextArea'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliUploaderMedia from '@blibli/blue.uploader-media/dist/uploader-media/blue/UploaderMedia'
import BliIconSiCross from '@blibli/blue-dls-library-icon/dist/Cross'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
// import BrandListMobile from '@/components/RA-Product/mobile/BrandListMobile'

export default {
  name: 'addBrand',
  data () {
    return {
      showBrandListFlag: false,
      addBrand: {
        brandName: '',
        brandDescription: '',
        brandLogoPath: '',
        profileBannerPath: ''
      },
      replacedLogoName: '',
      replacedProfileBannerName: '',
      replacedLogoImageFlag: false,
      replacedProfileBannerImageFlag: false,
      brandAvailability: true,
      brandBefore: '',
      brandDescriptionFlag: true,
      logoValidator: null,
      showLoder: false,
      showAvailableBrands: false,
      isInvalidBrandName: false,
      showChangeReplaceImage: false,
      changeDeleteImgMobile: {
        replaceImgKeyMobile: '',
        replaceImgFlagMobile: '',
        deleteImgMobile: '',
        imgWidthMobile: 0,
        imgHeightMobile: 0,
        imgSizeMobile: 0
      },
      visibleModal: true,
      isDlsDialogBoxOpen: false,
      dialogData: {}
    }
  },
  mounted () {
    this.checkForSpecialChar(brandObj.value)
    this.validateBrandName()
  },
  computed: {
    ...mapState(flow1Store, ['getBrandComponentFlags']),
    ...mapState(useCommonStore, ['getCreateProductId']),
  },
  methods: {
    getNameErrorMessage () {
      if (!this.addBrand.brandName) {
        return this.$t('error-messages.must-be-filled')
      } else if (!this.brandAvailability) {
        return this.$t('add-brand.brand-already-available')
      } else if (this.addBrand.brandName && this.isInvalidBrandName) {
        return this.$t('add-brand.invalid-char-found')
      } else {
        return ''
      }
    },
    hideAddBrandPopUp () {
      brandObj.addBrandPopUpFlags.showAddBrandComponent = false
      brandObj.addBrandPopUpFlags.showBrandListComponent = false
      flow1Store().mutateAddBrandComponentFlags(commonActions.createCopyOfObj(brandObj.addBrandPopUpFlags))
      this.$emit('close')
    },
    showBrandListPopUp () {
      brandObj.addBrandPopUpFlags.showAddBrandComponent = false
      brandObj.addBrandPopUpFlags.showBrandListComponent = true
      this.showAvailableBrands = commonActions.getDeviceType() !== 'Web'
      flow1Store().mutateAddBrandComponentFlags({...brandObj.addBrandPopUpFlags})
      formTrackerData.flow1('f1-s1-list-active-brand-click', 'step1', 'list-active-brand-click', null, [{'id': '', 'cd_4': this.getCreateProductId}])
    },
    updateBrandName () {
      brandObj.newBrandRequest = true
      if (brandObj.value !== this.addBrand.brandName) {
        brandObj.value = this.addBrand.brandName
      }
    },
    updateBrandImages (event, key, validWidth, validHeight, validSize, flag) {
      const uploadedImageFile = event.file
      if (key === 'brandLogoPath') {
        formTrackerData.flow1('f1-s1-upload-brand-logo-click', 'step1', 'upload-brand-logo-click', null, [{'id': '', 'cd_4': this.getCreateProductId}])
        this.replacedLogoName = uploadedImageFile.name
      } else if (key === 'profileBannerPath') {
        formTrackerData.flow1('f1-s1-upload-brand-profile-banner-click', 'step1', 'upload-brand-profile-banner-click', null, [{'id': '', 'cd_4': this.getCreateProductId}])
        this.replacedProfileBannerName = uploadedImageFile.name
      } else {
        // no action
      }
      uploadImgService.uploadImage([uploadedImageFile], validWidth, validHeight, validSize, this.updateImageData, key, flag, this.brandImageFailure)
      if (commonActions.getDeviceType() !== 'Web') {
        this.closeChangeDeleteImage()
      }
    },
    brandImageFailure (imgErrors) {
      commonActions.showDLSToaster(this, 'danger', imgErrors[0])
    },
    updateImageData (imageData, key, flag) {
      if (key === 'brandLogoPath') {
        this.logoValidator = imageData.file
      }
      this[flag] = true
      this.addBrand[key] = imageData
    },
    deleteImages (key) {
      if (key === 'brandLogo') {
        this.updateImageData({}, 'brandLogoPath', 'replacedLogoImageFlag')
        this.replacedLogoImageFlag = false
      } else if (key === 'brandBanner') {
        this.updateImageData({}, 'profileBannerPath', 'replacedProfileBannerImageFlag')
        this.replacedProfileBannerImageFlag = false
      } else {
        // no action
      }
      if (commonActions.getDeviceType() !== 'Web') {
        this.toggleChangeDeleteImage()
      }
    },
    checkBrandAvailabilty () {
      if (this.addBrand.brandName) {
        useCommonStore().mutateTextLoader(true)
        flow1Store().getBrandAvailablity({
          brand: this.addBrand.brandName,
          success: this.callOnBrandStatusSuccess
        })
      }
    },
    callOnBrandStatusSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.brandBefore = this.addBrand.brandName
      this.brandAvailability = !response.body.success
    },
    fieldValidation (field) {
      if (!this.addBrand.brandDescription && field === 'description') {
        this.brandDescriptionFlag = false
      } else if (field === 'description') {
        this.brandDescriptionFlag = true
      } else {
        // no action
      }
      if (this.brandBefore !== this.addBrand.brandName) {
        this.brandAvailability = true
      }
    },
    validateBrandName () {
      const validBrandRegex = '[\\x20-\\x7E]+'
      const result = this.addBrand.brandName.match(validBrandRegex)
      this.isInvalidBrandName = result ? result[0] !== result['input'] : true
    },
    requestNewBrand () {
      const brandData = {
        brandName: (this.addBrand.brandName).trim(),
        brandDescription: this.addBrand.brandDescription,
        imageLogo: this.addBrand.brandLogoPath.file,
        profileBanner: this.addBrand.profileBannerPath.file
      }
      brandObj.brand = brandData
      formTrackerData.flow1('f1-s1-submit-brand-click', 'step1', 'submit-brand-click', null, [{'id': '', 'cd_4': this.getCreateProductId}])
      this.showLoder = true
      if (commonActions.getDeviceType() !== 'Web') {
        useCommonStore().mutateTextLoader(true)
      }
      flow1Store().createBrandRequest({
        success: this.callOnBrandRequestSuccess
      })
    },
    callOnBrandRequestSuccess (response) {
      if (response.body.success) {
        formTrackerData.flow1('f1-s1-submit-brand-success', 'step1', 'submit-brand', 'success', [{'id': '', 'cd_1': this.addBrand.brandName, 'cd_4': this.getCreateProductId}])
        if (commonActions.getDeviceType() === 'Web') {
          commonActions.showToaster('success', this.addBrand.brandName + this.$t('add-brand.brand-success'))
        } else {
          useCommonStore().mutateTextLoader(false)
          this.openDialogBox()
        }
      } else {
        formTrackerData.flow1('f1-s1-submit-brand-fail', 'step1', 'submit-brand', 'fail', [{'id': '', 'cd_1': this.addBrand.brandName, 'cd_4': this.getCreateProductId}])
        if (commonActions.getDeviceType() !== 'Web') {
          useCommonStore().mutateTextLoader(false)
        }
        commonActions.showToaster('error', response.body.errorMessage)
      }
      this.updateBrandName()
      this.$emit('close')
    },
    openDialogBox () {
      this.dialogData = {
        type: 'success',
        title: this.$t('ra_product.requested_brand_dialog.title'),
        text: this.$t('ra_product.requested_brand_dialog.text'),
        confirmButtonText: this.$t('ra_product.requested_brand_dialog.continue'),
        confirmAction: this.closeDialogBox
      }
      this.isDlsDialogBoxOpen = true
    },
    closeDialogBox () {
      this.isDlsDialogBoxOpen = false
      // route to initial page
      this.$emit('requestBrandSuccess')
      this.visibleModal = false
    },
    checkForSpecialChar (brandName) {
      if (brandName) {
        const charCodeValue = brandName.charCodeAt(0)
        if (!(this.charCodeRangCheck(charCodeValue) ||
          charCodeValue === 8 || charCodeValue === 32)) {
          return this.checkForSpecialChar(brandName.substring(1))
        } else {
          this.addBrand.brandName = brandName
        }
      } else {
        this.addBrand.brandName = brandName
      }
    },
    charCodeRangCheck (charCodeValue) {
      return (this.inRange(charCodeValue, 64, 91)) ||
      (this.inRange(charCodeValue, 96, 123)) ||
      (charCodeValue >= 48 && charCodeValue <= 57)
    },
    inRange (charCodeValue, min, max) {
      return (charCodeValue > min && charCodeValue < max)
    },
    goToPreviousPage () {
      this.$emit('close-request-brand-mobile')
      this.visibleModal = false
    },
    toggleBrandListMobile () {
      this.showAvailableBrands = !this.showAvailableBrands
    },
    toggleChangeDeleteImage (logoOrBanner) {
      if (logoOrBanner) {
        this.changeDeleteImgMobile = logoOrBanner
      }
      this.showChangeReplaceImage = !this.showChangeReplaceImage
    },
    closeChangeDeleteImage () {
      this.showChangeReplaceImage = false
    }
  },

  components: {
    // BrandListMobile,
    BliField,
    BliTextField,
    BliTextArea,
    BliButton,
    DlsDialogBox,
    BliUploaderMedia,
    BliIconSiCross,
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter
  },
  directives: {
    sanitize
  }
}
