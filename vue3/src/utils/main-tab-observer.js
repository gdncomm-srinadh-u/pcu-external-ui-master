const callbacks = []

const addCallbackToMainTabObserver = function (callback) {
  callbacks.push(callback)
}

const createObserverForMainTab = function () {
  const observer = new MutationObserver(() => {
    callbacks.forEach(callback => callback())
  })
  let targetNode = document.getElementById('mainTab')
  observer.observe(targetNode, { attributes: true, childList: true, subtree: true })
}

const mainTabObserver = {
  addCallbackToMainTabObserver,
  createObserverForMainTab
}

export default mainTabObserver