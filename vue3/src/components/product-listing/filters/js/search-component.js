import ClickOutside from '@vue3/directives/click-outside'
import commonActions from '@vue3/utils/common-actions.js'

import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'


export default {
  name: 'KeyWordSearch',
  props: ['searchData', 'resetSearchKey'],
  data () {
    return {
      searchKeyWord: '',
      isShowSuggestions: false
    }
  },
  watch: {
    resetSearchKey(newVal) {
      if (newVal) {
        this.searchKeyWord = ''
      }
    }
  },
  computed: {
    setSearchKey () {
      this.searchKeyWord = this.searchData.searchKey || ''
    },
    isB2bSeller () {
      return commonActions.isOnlyB2bSeller()
    }
  },
  methods: {
    searchSuggestions (event) {
      this.callAction('productNameSelected', {searchKeyWord: this.searchKeyWord})
      if (this.searchKeyWord.length >= 3) {
        if (this.searchData.showSuggestions && event.keyCode !== 13) {
          this.isShowSuggestions = true
          this.callAction('searchProductName', this.searchKeyWord)
        } else {
          if (event.keyCode === 13) {
            this.searchProductsByName(event)
          }
        }
      }
    },
    itemSelected (selectedName) {
      this.isShowSuggestions = false
      this.searchKeyWord = selectedName.productName
      this.callAction('productNameSelected', {searchKeyWord: this.searchKeyWord})
    },
    hideSuggestion () {
      this.isShowSuggestions = false
    },
    callAction (name, value) {
      this.$emit(name, value)
    },
    searchProductsByName (event) {
      this.callAction('productNameSelected', {searchKeyWord: this.searchKeyWord})
      if ((this.searchKeyWord.length >= 3 && event.keyCode === 13) || event.keyCode === 13) {
        this.callAction('productNameSelected', {searchKeyWord: this.searchKeyWord, isEnterPressed: true})
      }
    },
    eraseSearchKey () {
      this.searchKeyWord = ''
      this.callAction('productNameSelected', {searchKeyWord: this.searchKeyWord, isEnterPressed: true})
    }
  },
  directives: {
    ClickOutside,
  },
  components: {
    BliField,
    BliTextField,
    BliList,
    BliLists
  }
}
