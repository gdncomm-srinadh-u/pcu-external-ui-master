import { mapState } from 'pinia'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliIconSiCheck from '@blibli/blue-dls-library-icon/dist/Check'
import BliIconSiCross from '@blibli/blue-dls-library-icon/dist/Cross'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import ClickOutside from '@vue3/directives/click-outside'
import validationObj from '@vue3/app-constants/validation-object'

export default {
  name: 'ScoreProgressBar',
  props: ['categoryCode', 'productScore', 'hideInfoIcon', 'scoreName', 'pageName'],
  data () {
    return {
      totalScore: productScoringRules.totalProductScore,
      scoringRulesArr: [],
      scoringRulesObj: productScoringRules.productScoringConsideredRules,
      scorePercent: '',
      productScoreRules: {},
      hideProgressBar: false,
      isTooltipOpen: false,
      visibleModal: false
    }
  },
  watch: {
    scoringRulesObj: {
      immediate: true,
      handler () {
        this.totalScore = productScoringRules.totalProductScore
        this.init()
      },
      deep: true
    }
  },
  computed: {
    ...mapState(flow1Store, ['getSelectedCatCode']),
    ...mapState(useCommonStore, ['getScoringRules']),

    calculateCriteriaCount () {
      let count = 0
      for (let i = 0; i < this.scoringRulesArr.length; i++) {
        if (this.getScoreValue(this.scoringRulesArr[i])) {
          count++
        }
      }
      return count
    },
    returnLabelColor () {
      switch (true) {
        case (this.totalScore >= 0 && this.totalScore <= 30) : {
          return 'red'
        }
        case (this.totalScore > 30 && this.totalScore <= 60) : {
          return 'yellow'
        }
        case (this.totalScore > 60 && this.totalScore <= 80) : {
          return 'green'
        }
        case (this.totalScore > 80 && this.totalScore <= 100) : {
          return 'blue'
        }
        default:
          return ''
      }
    }
  },
  created () {
    this.hideProgressBar = !!this.productScore
    productScoringRules.productScoringConsideredRules = this.scoringRulesObj
    productScoringRules.totalProductScore = this.totalScore
    this.init()
  },
  methods: {
    init () {
      this.scoringRulesArr = JSON.parse(JSON.stringify(productScoringRules.scoringRulesOrder))
      this.productScoreRules = useCommonStore().getScoringRules.productScoreRules
      if (this.productScoreRules && Object.keys(this.productScoreRules).length) {
        for (let i = 0; i < this.scoringRulesArr.length; i++) {
          if (!Object.keys(this.productScoreRules).includes(this.scoringRulesArr[i])) {
            this.scoringRulesArr.splice(i, 1)
            --i
          }
        }
        if (flow1Store().getSelectedCatCode && !this.hideProgressBar) {
          this.checkForAttributes()
        }
        this.getScorePercent()
      }
    },
    getScorePercent () {
      this.scorePercent = `width: ${productScoringRules.totalProductScore}%`
      this.totalScore = productScoringRules.totalProductScore
    },
    getScoreValue (rule) {
      this.scoringRulesObj = productScoringRules.productScoringConsideredRules
      if (Object.keys(this.scoringRulesObj).length) {
        if (rule === 'IMAGE_RULE') {
          if (!this.pageName || this.pageName === 'view') {
            let maxScore = this.productScoreRules?.VIDEO_URL_RULE.maxScore + this.productScoreRules?.IMAGE_RULE.maxScore
            let totalScore = this.scoringRulesObj['VIDEO_URL_RULE'].scoreValue + this.scoringRulesObj['IMAGE_RULE'].scoreValue
            return Math.round(totalScore) === Math.round(maxScore)
          } else {
            let totalScore = this.scoringRulesObj['VIDEO_URL_RULE'].scoreValue + this.scoringRulesObj['COMMON_IMAGE_RULE'].scoreValue
            let maxScore = this.productScoreRules?.VIDEO_URL_RULE.maxScore + this.productScoreRules?.COMMON_IMAGE_RULE.maxScore
            if (validationObj.productItems.length > 1) {
              totalScore += this.scoringRulesObj?.MULTI_VARIANT_IMAGE_RULE.scoreValue
              maxScore += this.productScoreRules?.MULTI_VARIANT_IMAGE_RULE.maxScore
            } else {
              totalScore += this.scoringRulesObj['SINGLE_VARIANT_IMAGE_RULE'].scoreValue
              maxScore += this.productScoreRules?.SINGLE_VARIANT_IMAGE_RULE.maxScore
            }
            return Math.round(totalScore) === Math.round(maxScore)
          }
        } else if (rule === 'REMAINING_ATTRIBUTE_RULE') {
          const totalScore = this.scoringRulesObj['REMAINING_ATTRIBUTE_RULE'].scoreValue +
            (this.scoringRulesObj['EAN_UPC_RULE'] ? this.scoringRulesObj['EAN_UPC_RULE'].scoreValue : 0)
          const maxScore = this.productScoreRules?.REMAINING_ATTRIBUTE_RULE.maxScore +
            (this.productScoreRules?.EAN_UPC_RULE ? this.productScoreRules['EAN_UPC_RULE'].maxScore : 0)
          return Math.round(totalScore) === Math.round(maxScore)
        } else {
          return Math.round(this.scoringRulesObj[rule]?.scoreValue) === Math.round(this.productScoreRules[rule]?.maxScore)
        }
      }
      return false
    },
    openScoringTooltip () {
      if (this.hideProgressBar && this.categoryCode) {
        this.callScoringRulesAPI()
      }
    },
    callScoringRulesAPI () {
      if (!this.isTooltipOpen && (!Object.keys(this.getScoringRules).length || this.getScoringRules.categoryCode !== this.categoryCode)) {
        useCommonStore().getProductScoringRules ({
          categoryCode: this.categoryCode,
          successCB: this.callScoringRulesApiSuccess,
          vm: this
        })
      } else {
        this.callScoringRulesApiSuccess()
      }
    },
    callScoringRulesApiSuccess () {
      if (!this.isTooltipOpen && this.getScoringRules.productScoreRules && Object.keys(this.getScoringRules.productScoreRules).length) {
        const scoringRules = JSON.parse(JSON.stringify(productScoringRules.globalProductScoringObj))
        Object.keys(this.getScoringRules.productScoreRules).forEach(key => {
          for (const j in scoringRules) {
            if (key === j) {
              productScoringRules.productScoringConsideredRules[key] = scoringRules[j]
              productScoringRules.productScoringConsideredRules[key].scoreValue = this.productScore[key]
            }
          }
        })
      }
      if (!this.isTooltipOpen) {
        // to avoid multiple tooltips together
        document.body.click()
      }
      this.isTooltipOpen = !this.isTooltipOpen
      this.init()
    },
    hideScoringTooltip () {
      this.isTooltipOpen = false
    },
    checkForAttributes () {
      if (this.scoringRulesObj['RECOMMENDED_ATTRIBUTE_RULE'] && !this.scoringRulesObj['RECOMMENDED_ATTRIBUTE_RULE'].attrCount) {
        this.scoringRulesArr.splice(this.scoringRulesArr.indexOf('RECOMMENDED_ATTRIBUTE_RULE'), 1)
      }
      if (this.scoringRulesObj['REMAINING_ATTRIBUTE_RULE'] && !this.scoringRulesObj['REMAINING_ATTRIBUTE_RULE'].attrCount) {
        this.scoringRulesArr.splice(this.scoringRulesArr.indexOf('REMAINING_ATTRIBUTE_RULE'), 1)
      }
      if (!productScoringRules.isVariantAttrPresent) {
        this.scoringRulesArr.splice(this.scoringRulesArr.indexOf('VARIANT_CREATING_RULE'), 1)
      }
    },
    toggleCriteriaMobile () {
      this.visibleModal = !this.visibleModal
    }
  },
  directives: {
    ClickOutside
  },
  components: {
    BliIconSiCircleInfo,
    BliIconSiCircleCheck,
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliIconSiCheck,
    BliIconSiCross,
    BliBadge
  }
}
