import { defineStore } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

import bulkProductService from '@vue3/api/bulk-product.service'
import commonActions from '@vue3/utils/common-actions'

const uploadedFiles = {
  content: [],
  pageMetaData: {
    pageNumber: 0,
    pageSize: 20,
    totalRecords: 0
  }
}
export const bulkProductStore = defineStore('bulkProductStore', {
  state: () => ({
    uploadedFiles,
    uploadedFileList: []
  }),
  getters: {
    getUploadedFiles: state => state.uploadedFiles,
    getUploadedFileList: state => state.uploadedFileList
  },
  actions: {
    mutateUploadedFiles(data) {
      this.uploadedFiles = data
    },
    mutateUploadedFileList(data) {
      this.uploadedFileList = data
    },
    mutateUploadedFileProgressState(data) {
      const {errorFileLink, status, isProcessCompleted, processCompletionPercentage, successRowCount, estimatedRemainingMinutes, bulkProcessType} = data.matchedFileObject
      this.uploadedFiles.content[data.inProgressFileIndex].errorFileLink = errorFileLink
      this.uploadedFiles.content[data.inProgressFileIndex].status = status
      this.uploadedFiles.content[data.inProgressFileIndex].isProcessCompleted = isProcessCompleted
      this.uploadedFiles.content[data.inProgressFileIndex].processCompletionPercentage = processCompletionPercentage
      this.uploadedFiles.content[data.inProgressFileIndex].successRowCount = successRowCount
      if (typeof estimatedRemainingMinutes === 'number') {
        this.uploadedFiles.content[data.inProgressFileIndex].estimatedRemainingMinutes = estimatedRemainingMinutes
      }
  
      this.uploadedFileList[data.inProgressFileIndex].errorFileLink = errorFileLink
      this.uploadedFileList[data.inProgressFileIndex].status = status
      this.uploadedFileList[data.inProgressFileIndex].bulkProcessType = bulkProcessType
    },
    mutateRemainingMinutes(data) {
      this.uploadedFiles.content[data.fileIndex].estimatedRemainingMinutes = data.estimatedRemainingMinutes
    },
    fetchUploadedFiles({ params, bulkProcessType, vm, successCB }) {
      bulkProductService.getBulkProcessStatusList(
        params,
        bulkProcessType,
        response => {
          useCommonStore().mutateTextLoader(false)
          if (response.body && response.body.content) {
            response.body.content = setEstimatedRemainingMinutes(response.body.content)
            this.uploadedFiles = response.body
            const uploadedFileList = response.body.content.map((item) => {
              return {
                uploadDate: item.uploadDate,
                uploadedFileName: item.uploadedFileName || '-',
                totalRowCountRequested: item.totalRowCountRequested,
                status: item.status,
                user: item.user,
                errorFileLink: item.errorFileLink,
                bulkProcessType: item.bulkProcessType,
                processCompletionPercentage: item.processCompletionPercentage
              }
            })
            this.uploadedFileList = uploadedFileList
            successCB && successCB()
          }
        }, error => {
          this.uploadedFiles = uploadedFiles
          this.uploadedFileList = []
          commonActions.apiFailureDLSToaster(error, vm)
        }
      )
    },
    fetchInProgressFileStatus({params, bulkProcessType, fetchInterval, inProgressFilesCount}) {
      bulkProductService.getBulkProcessStatusList(
        params,
        bulkProcessType,
        response => {
          if (response.body && response.body.content) {
            for (let i = 0; i < response.body.content.length; i++) {
              const matchedFileObject = response.body.content[i]
              const inProgressFileIndex = this.uploadedFiles.content.findIndex(file => file.bulkProcessCode === matchedFileObject.bulkProcessCode)
              const estimatedRemainingMinutes = getEstimatedRemainingMinutes(matchedFileObject.estimatedCompletionTime)
              matchedFileObject['estimatedRemainingMinutes'] = estimatedRemainingMinutes
              this.mutateUploadedFileProgressState({
                inProgressFileIndex,
                matchedFileObject
              })
              if (fetchInterval &&
                inProgressFilesCount === 1 &&
                (matchedFileObject.processCompletionPercentage === 100 || matchedFileObject.status !== 'IN_PROGRESS' || matchedFileObject.isProcessCompleted)) {
                clearInterval(fetchInterval)
              }
            }
          }
        }
      )
    },
    getSignedUrl({reqBody, successCB, vm}) {
      bulkProductService.getSignedUrl(reqBody, response => {      
        useCommonStore().mutateTextLoader(false)
        successCB && successCB(response.body.value)
      }, error => {
        commonActions.apiFailureDLSToaster(error, vm)
      })
    }
  }
})

function getEstimatedRemainingMinutes (estimatedCompletionTime) {
  if (estimatedCompletionTime) {
    const remainingMinutes = Math.floor((estimatedCompletionTime - new Date().getTime()) / (60 * 1000))
    return remainingMinutes > 0 ? remainingMinutes : 0
  }
  return undefined
}

function setEstimatedRemainingMinutes (response) {
  return response.map(res => {
    if (res.estimatedCompletionTime) {
      res['estimatedRemainingMinutes'] = getEstimatedRemainingMinutes(res.estimatedCompletionTime)
    }
    return res
  })
}
