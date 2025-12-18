import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'

const uploadVideoApi = {
  getVideoConfigurations (requestBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.upload_video.video_configurations, requestBody, successCB, errorCB)
  },
  getVideoUploadUrl (requestBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.upload_video.get_video_url, requestBody, successCB, errorCB)
  }
}
export default uploadVideoApi
