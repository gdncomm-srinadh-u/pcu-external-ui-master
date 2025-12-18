import { mapState } from 'pinia'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import { refreshDataLayer, pushToDataLayer, getOriginScreen } from "@vue3/utils/tracker.js"
import { useRoute } from "vue-router"
import { useCommonStore } from '@vue3/store/module/common-store'

export default {
  name: 'cancelPopup',
  data () {
    return {
      visibleModal: true,
      route: null
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton
  },
  mounted() {
     this.route = useRoute()
  },
  computed: {
    ...mapState(useCommonStore, ['getTrackerUniqueId']),
  },
  methods: {
    trackUserAction(actionType) {
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      refreshDataLayer();
      pushToDataLayer({
        event: "button_click",
        params: {
          origin_screen: originScreen,
          component: "add_product_cancel",
          cp1: actionType,
          cp5: this.getTrackerUniqueId
        },
      })
    }
  }
}
