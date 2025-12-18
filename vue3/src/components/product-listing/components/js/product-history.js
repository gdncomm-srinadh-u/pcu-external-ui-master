import { mapState } from 'pinia'
import imgConfig from '@vue3/app-constants/image-paths'
import commonActions from '@vue3/utils/common-actions.js'
import i18n from '@vue3/i18n'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliDatePicker from '@blibli/blue.date-picker/dist/date-picker/blue/DatePicker'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'

import BliIconSiCalendar from '@blibli/blue-dls-library-icon/dist/Calendar'
import BliIconSiSearch from '@blibli/blue-dls-library-icon/dist/Search'

export default {
  name: 'HistoryComponent',
  props: ['productData', 'isLoadDLS'],
  data () {
    return {
      productHistory: {content: []},
      page: 1,
      size: 10,
      visibleModal: true,
      titles: ['date', 'variantName', 'activity', 'user'],
      historyData: [],
      frozenPanes: {},
      showLoader: true,
      wholesaleActivities: {},
      imageGte: imgConfig.greaterThanEqualTo,
      searchString: '',
      isMoreThan1Month: false,
      showDatePicker: false,
      date: '',
      filterValue: [],
      filterValueText: this.$t('product-listing.all_variants'),
      dropdownList: [{
        text: 'product-detail.variant_name',
        value: 'VARIANT_NAME'
      }, {
        text: 'product-listing.activity',
        value: 'ACTIVITY'
      }],
      showReload: false,
      startDateArray: [],
      endDateArray: [],
      language: 'ID'
    }
  },
  mounted () {
    this.setInitialDates()
    this.getL5ProductHistory(0)
    this.language = this.getLanguageKey === 'en' ? 'EN' : 'ID'
  },
  computed: {
    ...mapState(useCommonStore, ['getLanguageKey']),
    showResetButton () {
      return !!(this.date.length || this.isMoreThan1Month || this.filterValue.length || this.searchString.length)
    }
  },
  methods: {
    setInitialDates () {
      const currentDate = new Date()
      let oneMonthBackDate = new Date()
      oneMonthBackDate.setMonth(oneMonthBackDate.getMonth())
      oneMonthBackDate = new Date(oneMonthBackDate)
      this.startDateArray = [oneMonthBackDate.getDate(), oneMonthBackDate.getMonth(), oneMonthBackDate.getFullYear()]
      this.endDateArray = [currentDate.getDate(), currentDate.getMonth(), currentDate.getFullYear()]
    },
    updateDatesForDatePicker (isMoreThan1Month) {
      this.searchString = ''
      this.filterValue = []
      if (isMoreThan1Month) {
        const oneMonthBackDate = new Date()
        oneMonthBackDate.setMonth(oneMonthBackDate.getMonth() - 2)
        oneMonthBackDate.setDate(oneMonthBackDate.getDate() - 1)
        const elevenMonthsBackDate = new Date(oneMonthBackDate)
        elevenMonthsBackDate.setMonth(elevenMonthsBackDate.getMonth() - 11)
        elevenMonthsBackDate.setDate(elevenMonthsBackDate.getDate() + 1)
        this.startDateArray = elevenMonthsBackDate.toLocaleDateString().split('/')
        this.endDateArray = oneMonthBackDate.toLocaleDateString().split('/')
      } else {
        this.setInitialDates()
      }
      this.date = ''
      this.$refs.datepicker.resetDate()
      this.getL5ProductHistory(0)
    },
    closeHistoryPopUp () {
      this.$emit('closeHistoryPopUp')
    },
    getKeyByValue (obj, value) {
      return Object.keys(obj).find(key => obj[key].toLowerCase() === value.toLowerCase())
    },
    getL5ProductHistory (page) {
      const translations = {
        en: i18n.global.messages.value['en']['product-listing']['history_activities_for_request'],
        id: i18n.global.messages.value['id']['product-listing']['history_activities_for_request']
      }
      let searchWord = ''
      if (this.searchString.length && this.searchString.toLowerCase().includes('update attribute')) {
        const splittedKeyWord = this.searchString.split('attribute ')
        searchWord = `ubah attribute ${splittedKeyWord[1]}`
      } else {
        searchWord = this.searchString.length ? this.getKeyByValue(translations[useCommonStore().getLanguageKey], this.searchString) : ''
      }
      const productSku = this.productData['productSku']
      const reqParam = {
        page,
        size: this.size
      }
      const dates = this.date && this.date.split('-')
      const requestBody = {
        productSku,
        keyword: searchWord || this.searchString,
        startDate: dates[0] ? this.convertDateToTimeStamp(dates[0]) : '',
        endDate: dates[1] ? this.convertDateToTimeStamp(dates[1].trim()) : '',
        searchField: this.filterValue[0],
        beforeOneMonths: this.isMoreThan1Month
      }
      this.showLoader = true
      productDetailStore().getL5ProductHistory({
        params: reqParam,
        reqBody: requestBody,
        successCB: this.callOnProductHistorySuccess,
        errorCB: this.callOnProductHistoryFailure
      })
    },
    callOnProductHistoryFailure () {
      this.showLoader = false
      this.showReload = true
    },
    historyTableData (data) {
      this.historyData = []
      for (let i = 0; i < data.length; i++) {
        this.historyData[i] = {
          date: new Date(),
          variantName: {
            gdnSku: data[i].gdnSku,
            gdnName: data[i].gdnName,
            pickUpPointName: data[i].pickupPointName
          },
          activity: {
            activity: data[i].activity,
            previous: data[i].oldValues,
            current: data[i].newValues
          },
          user: data[i].changedBy,
          changedBy: data[i].changedBy,
          oldValues: data[i].oldValues,
          accessTime: data[i].accessTime
        }
      }
      this.historyData = JSON.parse(JSON.stringify(this.historyData))
    },
    callOnProductHistorySuccess (response) {
      this.showLoader = false
      this.showReload = false
      this.productHistory = response
      this.historyTableData(response.content)
      this.generateWholesaleObj(response.content)
    },
    reloadProductHistory () {
      this.showLoader = true
      this.showReload = false
      setTimeout(() => {
        this.getL5ProductHistory(0)
      }, 1000)
    },
    searchHistory (event) {
      if (event.keyCode === 13) {
        this.getL5ProductHistory(0)
      }
    },
    getPaginatedData (pageNumber) {
      if (pageNumber - 1 >= 0) {
        this.productHistory.content = []
        this.showLoader = true
        this.getL5ProductHistory(pageNumber - 1)
        this.$refs['table-body'].scrollTop = 0
      }
    },
    generateWholesaleObj (content) {
      this.wholesaleActivities = {}
      for (let i = 0; i < content.length; i++) {
        if (content[i].activity === 'Harga grosir ditambahkan' || content[i].activity === 'Harga grosir diperbarui') {
          this.wholesaleActivities[i] = {
            oldValues: JSON.parse(content[i].oldValues),
            newValues: JSON.parse(content[i].newValues)
          }
        }
      }
    },
    showHistoryActivity (activity) {
      if (activity.match('Ubah attribute')) {
        const attrName = activity.replace('Ubah attribute', '')
        return `${this.$t('product-listing.history_activities.update-attribute')}${attrName}`
      }
      // Need revision history activity
      if (activity.includes('- Need revision')) {
        const needRevisionActivity = activity.split(' - ')
        const activity0 = this.$t(`product-listing.history_activities.${needRevisionActivity[0]}`)
        const activity1 = this.$t(`product-listing.history_activities.${needRevisionActivity[1]}`)
        return `${activity0} - ${activity1}`
      }
      return this.$t(`product-listing.history_activities.${activity}`)
    },
    getImageUrlList (imageUrlString) {
      return imageUrlString ? imageUrlString.split(',') : []
    },
    getDate (longValue) {
      return commonActions.getDate(longValue, true)
    },
    getDateAndTime (longValue) {
      return commonActions.getDateAndTime(longValue, true)
    },
    closeDatePicker () {
      this.showDatePicker = false
    },
    openDatePicker () {
      this.showDatePicker = true
    },
    updateValue (event) {
      const t = event.end ? ' - '.concat(event.end.toLocaleDateString('id-ID')) : ''
      this.date = event.start.toLocaleDateString('id-ID') + t
      event.start && event.end && this.closeDatePicker()
      this.getL5ProductHistory(0)
    },
    convertDateToTimeStamp (dateInput) {
      const dateArray = dateInput.split(/\D/)
      const date = new Date(dateArray[2], --dateArray[1], dateArray[0])
      return date.getTime()
    },
    resetFilters () {
      this.date = ''
      this.filterValue = []
      this.isMoreThan1Month = false
      this.searchString = ''
      this.filterValueText = this.$t('product-listing.all_variants')
      this.getL5ProductHistory(0)
      this.setInitialDates()
      this.$refs.datepicker.resetDate()
    },
    resetDate () {
      this.date = ''
      this.getL5ProductHistory(0)
    },
    convertSearchCount (counts) {
      return commonActions.convertCurrency(counts)
    },
    resetSearchData () {
      this.searchString = ''
      this.filterValue = []
      this.filterValueText = this.$t('product-listing.all_variants')
    },
    updateFilterValue (item) {
      this.filterValueText = this.$t(item.text)
    }
  },
  components: {
    BliButton,
    BliDatePicker,
    BliDropdown,
    BliDropdownTrigger,
    BliField,
    BliList,
    BliLists,
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliPagination,
    BliSearchBar,
    BliSwitch,
    BliTable,
    BliTextField,
    BliIconSiCalendar,
    BliIconSiSearch,
  }
}
