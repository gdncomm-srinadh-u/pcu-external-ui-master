export default {
  name: 'BreadcrumbsComponent',
  props: ['breadcrumbsList'],
  methods: {
    routePageTo (routeTo) {
      this.$router.push({ name: routeTo })
    }
  }
}
