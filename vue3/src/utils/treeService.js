import {qrCodeStore} from '@vue3/store/module/qrcode-store'

const getSubCategorySuccess = function (response, treeDataCopy, treePath) {
  const treeData = JSON.parse(JSON.stringify(treeDataCopy))
  let subCatData = treeData
  for (let i = 0; i < treePath.length; i++) {
    if (subCatData[parseInt(treePath[i], 10)].children) {
      subCatData = subCatData[parseInt(treePath[i], 10)].children
    } else {
      subCatData = subCatData[parseInt(treePath[i], 10)]
    }
  }
  if (response) {
    subCatData['children'] = response
    qrCodeStore().mutateCategoryTreeData(treeData)
  }
}

const removeChildData = function (parentNode, treeDataCopy, treePath) {
  const treeData = JSON.parse(JSON.stringify(treeDataCopy))
  let subCatData = treeData
  for (let i = 0; i < treePath.length; i++) {
    if (i === treePath.length - 1) {
      subCatData = subCatData[parseInt(treePath[i], 10)]
    } else {
      subCatData = subCatData[parseInt(treePath[i], 10)].children
    }
  }
  delete subCatData['children']
  qrCodeStore().mutateCategoryTreeData(treeData)
}

const treeService = {
  getSubCategorySuccess,
  removeChildData
}

export default treeService
