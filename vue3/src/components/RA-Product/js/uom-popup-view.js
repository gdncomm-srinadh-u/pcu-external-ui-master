import {mapState} from 'pinia'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliChips from '@blibli/blue.chips/dist/chips/blue/Chips'
import BliChip from '@blibli/blue.chips/dist/chips/blue/Chip'
import {useCommonStore} from '@vue3/store/module/common-store'

export default {
  name: 'UomPopupView',
  props: ['uomData'],
  data () {
    return {
      uomDetails: [],
      uomTableHeader: ['uom_name', 'type', 'dimension', 'weight_kg', 'conversion'],
    }
  },
  created () {
    this.uomDetails = this.uomData
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getLanguageKey'])
  },
  methods: {
    closeUomPopupView () {
      this.$emit('close-uom-popup-view')
    },
    getUomDisplayName (uomCode) {
      const uomObj = JSON.parse(this.getFeatureSwitchData?.uomType)
      if (uomObj[uomCode]) {
        return this.getLanguageKey === 'en' ? uomObj[uomCode].displayNameEn || uomObj[uomCode].displayName : uomObj[uomCode].displayName
      }
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliButton,
    BliTable,
    BliBadge,
    BliChips,
    BliChip,
  }
}