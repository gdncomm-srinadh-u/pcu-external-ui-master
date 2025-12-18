import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiLike from '@blibli/blue-dls-library-icon/dist/Like'
import BliIconSiDislike from '@blibli/blue-dls-library-icon/dist/Dislike'
import BliTextArea from '@blibli/blue.text-area/dist/text-area/blue/TextArea'
import BliField from '@blibli/blue.field/dist/field/blue/Field'

export default {
  name: 'OptimisationFeedback',
  props: ['suggestionFeedbackContent'],
  data () {
    return {
      suggestion: JSON.parse(JSON.stringify(this.suggestionFeedbackContent))
    }
  },
  mounted () {
    document.addEventListener("keydown", (e) => {
      if (e.keyCode == 27) {
        this.closeFeedbackPopup()
      }
    })
  },
  computed: {
    enableSave () {
      return this.suggestion.some(item => item.liked || item.unLiked)
    }
  },
  methods: {
    toggleSuggestion (key, value) {
      if (value) {
        this.suggestion[key].liked = !this.suggestion[key].liked
        this.suggestion[key].unLiked = false
      } else {
        this.suggestion[key].unLiked = !this.suggestion[key].unLiked
        this.suggestion[key].liked = false
      }
    },
    closeFeedbackPopup () {
      this.$emit('closeSuggestionPopup')
    },
    submitFeedback () {
      const suggestionFeedback = [] 
      this.suggestion.forEach(item => {
        const value = {
          suggestionName: item.name,
          feedbackType: item.liked || !!item.liked,
          notes: item.feedback || ''
        }
        suggestionFeedback.push(value)
      })
      this.$emit('submitOptimiseFeedback', suggestionFeedback)
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliIconSiLike,
    BliIconSiDislike,
    BliTextArea,
    BliField
  }
}