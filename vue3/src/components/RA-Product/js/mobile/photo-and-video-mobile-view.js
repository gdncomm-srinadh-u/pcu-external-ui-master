import validationObj from '@vue3/app-constants/validation-object'
export default {
  name: 'PhotoAndVideoMobileView',
  data () {
    return {
      validator: JSON.parse(JSON.stringify(validationObj))
    }
  },
  methods: {
    openPhotoVideoEdit () {
      this.$emit('open-photo-video-edit')
    }
  }
}
