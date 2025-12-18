import commonActions from '@vue3/utils/common-actions'
import BliCarouselBanner from '@blibli/blue.carousel-banner/dist/carousel-banner/blue/CarouselBanner'

export default {
  name: 'commonImagePreviewSection',
  props: ['commonImages'],
  methods: {
    getImagePath (locationPath, activeLocation) {
      return commonActions.getImgPath(locationPath, activeLocation)
    }
  },
  components: {
    BliCarouselBanner
  }
}
