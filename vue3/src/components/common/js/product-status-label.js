import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliIconSiCircleCross from '@blibli/blue-dls-library-icon/dist/CircleCross'
import commonActions from '@vue3/utils/common-actions'

export default {
  name: 'ProductStatusLabel',
  props: ['viewConfigs', 'cncVisible'],
  computed: {
    getFilteredViewConfigs () {
      return this.viewConfigs.filter(config => config.channelId === 'DEFAULT' || config.channelId === 'CNC')
    }
  },
  methods: {
    isAnyChannelWithStatus (status) {
      return this.getFilteredViewConfigs.some(config => this.checkChannelStatus(config.channelId, status))
    },
    getConfig (channel) {
      return this.viewConfigs.find(config => config.channelId === channel) || { display: false, buyable: false }
    },
    isChannelActive (channelId) {
      return this.checkChannelStatus(channelId, 'online') || this.checkChannelStatus(channelId, 'buyable') || this.checkChannelStatus(channelId, 'teaser')
    },
    checkChannelStatus (channel, status) {
      return commonActions.checkChannelStatus(this.getConfig(channel), status)
    }
  },
  components: {
    BliBadge,
    BliIconSiCircleCheck,
    BliIconSiCircleCross
  }
}
