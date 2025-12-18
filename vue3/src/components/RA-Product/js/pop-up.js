import {mapState} from 'pinia'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import addBrand from '@vue3/components/RA-Product/AddBrand'
import brandList from '@vue3/components/RA-Product/BrandList'
import formTrackerData from '@vue3/utils/form-trackers-data.js'

export default {
  name: 'brandPopUp',
  data () {
    return {
      showBrandListPop: false,
      brandComponents: {
        addBrand: 'addBrand',
        brandList: 'brandList'
      }
    }
  },
  computed: {
    ...mapState(flow1Store, ['getBrandComponentFlags']),
    ...mapState(useCommonStore, ['getCreateProductId'])
  },
  methods: {
    hideAddBrandPopUp () {
      this.$emit('hideAddBrandPopUp')
      formTrackerData.flow1('f1-s1-close-brand-modal', 'step1', 'close-brand-modal', null, [{'id': '', 'cd_4': this.getCreateProductId}])
    }
  },
  components: {
    addBrand,
    brandList
  },
}
