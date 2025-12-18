import commonActions from '@vue3/utils/common-actions'
import SectionLoader from '@vue3/components/common/SectionLoader'

export default {
  name: 'PromoDetails',
  props: {
    'promoDetails': Object,
    'showLoader': Boolean
  },
  methods: {
    formatDate (date) {
      return commonActions.formateDate(date)
    }
  },
  components: {
    SectionLoader
  }
}
