const videoUploadRules = {
  MAX_RESOLUTION: {
    text: 'max_resolution',
    isValid: true
  },
  DURATION: {
    text: 'duration',
    isValid: true
  }, 
  FORMAT: {
    text: 'format',
    isValid: true
  },
  PROCESS_IMAGE: {
    text: 'process_message',
    isValid: true
  },
  RATIO: {
    text: 'ratio',
    isValid: true
  },
  MAX_FILE_SIZE: {
    text: 'max_file_size',
    isValid: true
  }
}
const videoConfiguration = {
  MIN_DURATION: 10,
  MAX_DURATION:30,
  MAX_FILE_SIZE: 31457280, // 30MB
  VIDEO_MAX_WIDTH: 3840,
  VIDEO_MAX_HEIGHT: 2160,
  VIDEO_MIN_WIDTH: 1280,
  VIDEO_MIN_HEIGHT: 720,
  MIN_RESOLUTION: '720p',
  MAX_RESOLUTION: '4k',
  TYPE: 'video/mp4',
  COMPRESSION: true
}

export {
  videoUploadRules,
  videoConfiguration
}