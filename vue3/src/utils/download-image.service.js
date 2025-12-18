
const getImageDataUrl = function (url) {
  return new Promise(async (resolve, reject) => {
    const res = await fetch(url)
    const blob = await res.blob()
    const reader = new FileReader()
    reader.onload = (e) => {
      resolve(e.target.result)
    }
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

export default {
  getImageDataUrl
}
