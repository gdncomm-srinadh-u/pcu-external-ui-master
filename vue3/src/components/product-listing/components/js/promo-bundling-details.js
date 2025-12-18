import SectionLoader from '@vue3/components/common/SectionLoader'

export default {
  name: 'promoBundlingDetails',
  props: {
    'promoBundlingDetails': Array,
    'showLoader': Boolean
  },
  methods: {
    formatDate (date) {
      const formattedDate = new Date(date)
      return formattedDate.toLocaleDateString()
    }
  },
  components: {
    SectionLoader
  }
}
