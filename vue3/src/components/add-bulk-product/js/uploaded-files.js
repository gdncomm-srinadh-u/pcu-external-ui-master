import {mapState} from 'pinia'
import {bulkProductStore} from '@vue3/store/module/bulk-product.store.js'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'

import {tableTitles, tableDefaultParams, bulkEstimationIntervalThreshold} from '@vue3/app-constants/bulk-product.constants'
import commonActions from '@vue3/utils/common-actions'

export default {
  name: 'UploadedFiles',
  data () {
    return {
      titles: tableTitles,
      bulkProcessType: '',
      params: {...tableDefaultParams},
      fetchInterval: null,
      estimationInterval: null,
      fetchEstimationsInterval: null
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData']),
    ...mapState(bulkProductStore, ['getUploadedFiles', 'getUploadedFileList']),
  },
  created () {
    const currentPathList = this.$router.currentRoute._value.path.split('/')
    this.bulkProcessType = currentPathList.includes('upload') ? 'ProductCreationUpload' : 'ProductLevel3'
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  mounted() {
    this.fetchUploadedFiles()
  },
  methods: {
    fetchUploadedFiles (page = 1) {
      this.clearAllIntervals()
      this.params.page = page - 1
      this.params.estimationsNeeded = true
      this.useCommonStores.mutateTextLoader(true)
      bulkProductStore().fetchUploadedFiles({
        params: this.params,
        bulkProcessType: this.bulkProcessType,
        vm: this,
        successCB: this.fetchUploadedFilesSuccess
      })
    },
    getPaginatedData (page) {
      if (page !== this.getUploadedFiles.pageMetaData.pageNumber + 1) {
        this.fetchUploadedFiles(page)
      }
    },
    getEstimatedRemainingMinutes () {
      this.estimationInterval = setInterval(() => {
        const uploadedFiles = bulkProductStore().getUploadedFiles.content
        let isAnyFileInprogress = false
        for (let i = 0; i < uploadedFiles.length; i++) {
          if (uploadedFiles[i].estimatedRemainingMinutes && uploadedFiles[i].estimatedRemainingMinutes > 1) {
            isAnyFileInprogress = true
            bulkProductStore().mutateRemainingMinutes({fileIndex: i, estimatedRemainingMinutes: uploadedFiles[i].estimatedRemainingMinutes - 1})
          } else if (uploadedFiles[i].estimatedRemainingMinutes === 1) {
            isAnyFileInprogress = true
            this.fetchInProgressFileStatus(uploadedFiles[i].bulkProcessCode, undefined, true)
          }
        }
        if (!isAnyFileInprogress) {
          clearInterval(this.estimationInterval)
        }
      }, 1000 * 60)
    },
    fetchInProgressFileMinutes () {
      this.fetchEstimationsInterval = setInterval(() => {
        const uploadedFiles = bulkProductStore().getUploadedFiles.content
        let isAnyFileInprogress = false
        for (let i = 0; i < uploadedFiles.length; i++) {
          if (uploadedFiles[i].estimatedRemainingMinutes && uploadedFiles[i].estimatedRemainingMinutes > 1) {
            isAnyFileInprogress = true
            this.fetchInProgressFileStatus(uploadedFiles[i].bulkProcessCode, undefined, true)
          }
        }
        if (!isAnyFileInprogress) {
          clearInterval(this.fetchEstimationsInterval)
        }
      }, this.getFeatureSwitchData.bulkEstimationIntervalLimit || (60 * 1000))
    },
    fetchUploadedFilesSuccess () {
      this.useCommonStores.mutateTextLoader(false)
      if (!useCommonStore().getFeatureSwitchData.bulkEstimationIntervalLimit || this.getFeatureSwitchData.bulkEstimationIntervalLimit > bulkEstimationIntervalThreshold) {
        this.getEstimatedRemainingMinutes()
      }
      if (useCommonStore().getFeatureSwitchData.bulkEstimationIntervalLimit) {
        this.fetchInProgressFileMinutes()
      }
      this.fetchInterval = setInterval(() => {
        const inProgressFiles = this.getUploadedFiles.content.filter(file => !file.isProcessCompleted && file.status === 'IN_PROGRESS')
        if (inProgressFiles.length) {
          const bulkProcessCodes = inProgressFiles.map(file => file.bulkProcessCode).toString()
          this.params.page = 0
          this.fetchInProgressFileStatus(bulkProcessCodes, inProgressFiles.length)
        } else {
          clearInterval(this.fetchInterval)
        }
      }, this.getFeatureSwitchData.bulkListingIntervalLimit || 6000)
    },
    fetchInProgressFileStatus (bulkProcessCodes, inProgressFilesCount, estimationsNeeded = false) {
      bulkProductStore().fetchInProgressFileStatus({
        params: {...this.params, bulkProcessCodes, estimationsNeeded},
        bulkProcessType: this.bulkProcessType,
        fetchInterval: this.fetchInterval,
        inProgressFilesCount
      })
    },
    getFormattedDate (longValue) {
      return commonActions.getFormattedDate(longValue)
    },
    getFormattedTime (longValue) {
      return commonActions.getFormattedTime(longValue)
    },
    clearAllIntervals () {
      this.fetchInterval && clearInterval(this.fetchInterval)
      this.estimationInterval && clearInterval(this.estimationInterval)
      this.fetchEstimationsInterval && clearInterval(this.fetchEstimationsInterval)
    }
  },
  unmounted() {
    this.clearAllIntervals()
  },
  components: {
    BliBanner,
    BliTable,
    BliPagination,
    BliBadge,
    BliEmptyState
  }
}
