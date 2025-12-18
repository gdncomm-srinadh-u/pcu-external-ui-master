<template>
  <div id="bulk-update-download-section" v-if="Object.keys(getBusinessPartner.company).length">
    <bulk-update-download-section/>
    <right-panel-section-ticker/>
  </div>
</template>

<script>
import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'

import BulkUpdateDownloadSection from '@vue3/components/add-bulk-product/BulkUpdateDownloadSection'
import RightPanelSectionTicker from '@vue3/components/add-bulk-product/RightPanelSectionTicker'

export default {
  name: 'BulkUpdateDownloadSection',
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner'])
  },
  components: {
    BulkUpdateDownloadSection,
    RightPanelSectionTicker
  }
}

</script>
