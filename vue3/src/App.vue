<template>
  <div id="app-vue3" class="blu-page external-main-page" :class="{'app__wrpr_mobile': getDeviceType() !== 'Web'}">
    <router-view v-if="isInitialAPISuccess" :key="$route.name"/>
    <screen-loader-with-text
      v-if="!isInitialAPISuccess"
      :imagePath="$imgPath.bouncingBoxLoader"
    />
  </div>
</template>

<script>
import {setLocale, loadLanguagesFiles} from '@vue3/i18n'
import commonActions from '@vue3/utils/common-actions.js'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import {useCommonStore} from '@vue3/store/module/common-store'
import screenLoaderWithText from '@vue3/components/common/ScreenLoaderWithText'

export default {
  name: 'App',
  data() {
    return {
      isInitialAPISuccess: false
    }
  },
  mounted () {
    this.$nextTick(async() => {
      // init localization
      const commonStore = useCommonStore()
      commonStore.mutateLanguageKey(null)
      await loadLanguagesFiles('id')
      await loadLanguagesFiles('en')
      const lang = (localStorage.getItem('NG_TRANSLATE_LANG_KEY') === 'en' ? 'en' : 'id')
      setLocale(lang)
      commonStore.mutateLanguageKey(lang)
      setTimeout(function () {
        if (document.getElementById('lang-id')) {
          document.getElementById('lang-id').addEventListener('click', () => {
            setLocale('id')
            commonStore.mutateLanguageKey('id')
          })
        }
        if (document.getElementById('lang-en')) {
          document.getElementById('lang-en').addEventListener('click', () => {
            setLocale('en')
            commonStore.mutateLanguageKey('en')
          })
        }
      }, 1000)
      useCommonStore().getUsersDetails({ success: this.getFeatureSwitches , failure: this.getFeatureSwitches })
    })
  },
  methods: {
    getDeviceType () {
      return commonActions.getDeviceTypeForPdpView()
    },
    getFeatureSwitches (userDetails) {
      Promise.allSettled([
        useCommonStore().getAllExternalTemplateDownloadPath(),
        useCommonStore().getBusinessPartners({vm: this}),
        useCommonStore().getKeywordValidationList({vm: this}),
        useCommonStore().getFeatureSwitchInfo(),
        useCommonStore().getSellerPenaltyInfo({vm: this})
      ]).then(() => {
        this.isInitialAPISuccess = true
      })
      this.getPickUpDetails(100, userDetails)
      useCommonStore().getInternalFeatureSwitchInfo()
    },
    getPickUpDetails (size, userDetails) {
      const requestBody = raProductConstants.pickupPointRequestBody
      requestBody.businessPartnerCode = userDetails.mode?.code || useCommonStore().getUserDetails.mode?.code
      requestBody.defaultAddress = null
      useCommonStore().getAllPickupPointDetails({
        requestBody,
        params: {
          page: 0,
          size
        },
        vm: this
      })
    }

  },
  components: {
    screenLoaderWithText
  }
}
</script>

<style lang="scss" scoped>
  #app-vue3.external-main-page {
    background-color: white;
  }
  .blu .blu-page {
    &.app__wrpr_mobile {
      overflow: scroll;
      height: 100vh;
    }
  }
</style>
