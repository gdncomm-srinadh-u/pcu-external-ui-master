import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import commonConstants from '@vue3/app-constants/common-constants'


import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'ProductLimitPopup',
  data () {
    return {
      visibleModel: true
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData'])
  },
  methods: {
    openListingPage () {
      this.$router.push({name: 'activeDefaultPage'})
    },
    openOfficialStore () {
      window.open(commonConstants.officialStoreUrl, '_blank')
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton
  }
}