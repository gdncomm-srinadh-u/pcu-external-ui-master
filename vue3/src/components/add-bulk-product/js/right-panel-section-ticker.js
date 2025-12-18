import commonActions from '@vue3/utils/common-actions'

import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'

export default {
  name: 'RightPanelSectionTicker',
  props: ['isTemplateBanner'],
  computed: {
    bulkTemplateInfo () {
      return commonActions.bulkTemplateInfo()
    }
  },
  components: {
    BliBanner
  }
}