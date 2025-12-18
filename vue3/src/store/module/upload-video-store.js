import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'
import { videoConfiguration } from '@vue3/app-constants/video-constants'
import uploadVideoService from '@vue3/api/upload-video-service'
import commonAction from '@vue3/utils/common-actions'

export const useUploadVideoStore = defineStore('uploadVideoStore', () => {
  const commonStore = useCommonStore()
  // ref is used to create a reactive reference to the signedUrlInfo
  const signedUrlInfo = ref({})

  // actions
  const getUploadVideoConfigurations = ({requestBody, vm}) => {
    uploadVideoService.getVideoConfigurations(requestBody,
      response => {
      commonStore.mutateTextLoader(false)
      const config = response?.body?.value
      if (config) {
        const videoConfigurationInfo = {
          MIN_DURATION: config.minimumDuration,
          MAX_DURATION: config.maximumDuration,
          MAX_FILE_SIZE: config.maximumFileSize,
          VIDEO_MAX_WIDTH: config.maxWidth,
          VIDEO_MAX_HEIGHT: config.maxHeight,
          VIDEO_MIN_WIDTH: config.minWidth,
          VIDEO_MIN_HEIGHT: config.minHeight,
          MIN_RESOLUTION: config.minimumResolution,
          MAX_RESOLUTION: config.maximumResolution,
          TYPE: config.format,
          COMPRESSION: config.compression
        }
        Object.assign(videoConfiguration, videoConfigurationInfo)
      }
    }, error => {
      commonAction.apiFailureDLSToaster(error, vm)
    })
  }
  const getVideoUploadUrl = ({requestBody, vm}) => {
    uploadVideoService.getVideoUploadUrl(requestBody,
      response => {
        commonStore.mutateTextLoader(false)
        if (response?.body?.value) {
          signedUrlInfo.value = response?.body?.value
          signedUrlInfo.value['videoName'] = requestBody.videoName
        }
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      })
  }

  const uploadVideoToSignedUrl = async (uploadedVideo) => {
    try {
      const response = await fetch(signedUrlInfo.value.videoSignedUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'video/mp4'
        },
        body: uploadedVideo
      })
       /* istanbul ignore next */
      if (!response.ok) {
        throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
      }
      return response;
    } catch (error) {
       /* istanbul ignore next */
      console.error('Error uploading video:', error);
       /* istanbul ignore next */
      commonStore.mutateTextLoader(false)
       /* istanbul ignore next */
      throw error;
    }
  }

  const uploadThumbnailToSignedUrl = async (uploadedImage) => {
    try {
      const response = await fetch(signedUrlInfo.value.imageSignedUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'image/jpeg'
        },
        body: uploadedImage
      })
       /* istanbul ignore next */
      if (!response.ok) {
        throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
      }
      return response;
    } catch (error) {
       /* istanbul ignore next */
      console.error('Error uploading image:', error);
       /* istanbul ignore next */
      commonStore.mutateTextLoader(false)
       /* istanbul ignore next */
      throw error;
    }
  }

  // Getters as computed properties
  const getSignedUrlInfo = computed(() => signedUrlInfo.value)

  const resetSignedUrlInfo = function() {
    signedUrlInfo.value = {}
  }

  return {
    // reactive reference
    signedUrlInfo,
    // actions
    getUploadVideoConfigurations,
    getVideoUploadUrl,
    uploadVideoToSignedUrl,
    uploadThumbnailToSignedUrl,
    // getters
    getSignedUrlInfo,
    // mutations
    resetSignedUrlInfo
  }
})
