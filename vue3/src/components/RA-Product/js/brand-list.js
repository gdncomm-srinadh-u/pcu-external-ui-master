import {mapState, storeToRefs} from 'pinia'
import {flow1Store} from '@vue3/store/module/flow1-store'

import brandObj from '@vue3/app-constants/brand-data'
import sectionLoader from '@vue3/components/common/SectionLoader'
import commonActions from '@vue3/utils/common-actions.js'

import BliIconSiCross from '@blibli/blue-dls-library-icon/dist/Cross'
import BliIconSiSearch from '@blibli/blue-dls-library-icon/dist/Search'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'

export default {
  name: 'brandList',
  setup() {
    const flow1Stores = flow1Store()
    const { getAvailableBrandList } = storeToRefs(flow1Stores)
    return { getAvailableBrandList }
  },
  data () {
    return {
      brandListObj: {
        page: 1,
        size: 10,
        searchValue: '',
        markForDelete: false
      },
      showLoader: false,
      visibleModal: true
    }
  },
  computed: {
    ...mapState(flow1Store, ['getBrandComponentFlags', 'getAvailableBrandList'])
  },
  mounted () {
    this.getBrandList(1)
  },
  methods: {
    scrollBrandsMore () {
      const brandList = document.getElementById('available-brands-list')
      if (brandList) {
        brandList.addEventListener('scroll', this.scrollToBottom(brandList))
      }
    },
    scrollToBottom (element) {
      if (element.offsetHeight + element.scrollTop >= element.scrollHeight) {
        this.loadMore()
      }
    },
    loadMore () {
      const totalPages = Math.ceil(this.getAvailableBrandList.metadata.totalItems / this.getAvailableBrandList.metadata.size)
      if (this.getAvailableBrandList.metadata.page < totalPages - 1) {
        this.getBrandList(this.getAvailableBrandList.metadata.page)
      }
    },
    hideBrandListPopUp () {
      brandObj.addBrandPopUpFlags.showAddBrandComponent = true
      brandObj.addBrandPopUpFlags.showBrandListComponent = false
      this.visibleModal = false
      flow1Store().mutateAddBrandComponentFlags(commonActions.createCopyOfObj(brandObj.addBrandPopUpFlags))
    },
    searchBrand () {
      if (commonActions.getDeviceType() !== 'Web') {
        flow1Store().mutateAvailableBrandList({content: [],
          metadata: {
            page: 0,
            size: 10,
            totalItems: 0
          }
        })
      }
      this.getBrandList(1)
    },
    getBrandList (pageNo) {
      this.showLoader = true
      this.brandListObj.page = pageNo
      flow1Store().getAvailableBrandListData({
        data: {
          page: pageNo - 1,
          size: 10,
          brandName: this.brandListObj.searchValue,
          markForDelete: this.brandListObj.markForDelete,
        },
        success: this.callOnAvailableBrandListSuccess,
        vm: this
      })
    },
    callOnAvailableBrandListSuccess (response) {
      let brandList = {
        content: [],
        metadata: {
          page: 0,
          size: 10,
          totalItems: 0
        }
      }
      if (commonActions.getDeviceType() !== 'Web') {
        brandList = JSON.parse(JSON.stringify(this.getAvailableBrandList))
        brandList.content.push.apply(brandList.content, response.content)
      }
      flow1Store().mutateAvailableBrandList({
        content: brandList.content.length ? brandList.content : response.content,
        metadata: {
          page: response.metadata.page + 1,
          size: response.metadata.size,
          totalItems: response.metadata.totalItems
        }
      })
      this.showLoader = false
    },
    closeBrandListMobile () {
      flow1Store().mutateAvailableBrandList({
        content: [],
        metadata: {
          page: 0,
          size: 10,
          totalItems: 0
        }
      })
      this.$emit('close-brand-list-mobile')
    }
  },
  components: {
    BliField,
    BliTextField,
    BliPagination,
    BliPaginationInput,
    BliIconSiSearch,
    BliIconSiCross,
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    sectionLoader
  },
}
