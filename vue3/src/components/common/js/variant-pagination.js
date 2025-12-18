export default {
  name: 'VariantPagination',
  props: {
    pageMetaData: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      totalPages: 0
    }
  },
  mounted () {
    this.getTotalPages()
  },
  methods: {
    getTotalPages () {
      this.totalPages = Math.ceil(this.pageMetaData.totalItems / this.pageMetaData.size, 10)
    },
    clickOnPageNumber (page) {
      this.$emit('pageChanged', page)
    }
  }
}
