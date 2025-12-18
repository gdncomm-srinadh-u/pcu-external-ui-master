import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliTextArea from '@blibli/blue.text-area/dist/text-area/blue/TextArea'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'SuggestionFeedback',
  data () {
    return {
      feedbackValue: '',
      isSuggestionPopupActive: true
    }
  },
  methods: {
    closeSuggestionFeedback (isSubmit) {
      this.$emit('close-suggestion-popup', {isSubmit, feedbackValue: this.feedbackValue})
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliField,
    BliTextArea,
    BliButton
  }
}