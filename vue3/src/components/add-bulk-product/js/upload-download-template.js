import RightPanelSectionTicker from '@vue3/components/add-bulk-product/RightPanelSectionTicker'
import TemplateDownloadSection  from '@vue3/components/add-bulk-product/TemplateDownloadSection'

export default {
  name: 'UploadDownloadTemplate',
  data () {
    return {
      enableBulkTemplateBanner: false
    }
  },
  components: {
    RightPanelSectionTicker,
    TemplateDownloadSection
  }
}