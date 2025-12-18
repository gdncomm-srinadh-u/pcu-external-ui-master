import axios from 'axios'

const dataAdapter = fn => {
  return res => {
    const response = res.response || res
    fn && fn({
      status: response?.status,
      statusText: response?.status,
      body: response?.data,
      data: response?.data,
      headers: response?.headers || (res?.config && res.config?.headers) || {},
      originalResponse: res,
      url: response?.config?.url
    })
  }
}

const commonApi = {
  getDataViaApi (path, cb, errorHandler, data) {
    let headerObject = {
      'Content-Type': 'application/json'
    }
    const new_params = new URLSearchParams(data)
    axios.get(path, {headers: headerObject, params: new_params})
      .then(dataAdapter(cb))
      .catch(dataAdapter(errorHandler))
  },
  postDataViaApi (path, data, cb, errorHandler) {
    axios.post(path, data)
      .then(dataAdapter(cb))
      .catch(dataAdapter(errorHandler))
  },
  postDataWithParamsViaApi (path, params, payload, cb, errorHandler) {
    const new_params = new URLSearchParams(params)
    axios.post(path, payload, { params: new_params })
      .then(dataAdapter(cb))
      .catch(dataAdapter(errorHandler))
  },
  postDataWithParamsAndBlobViaApi (path, params, payload, cb, errorHandler) {
    const new_params = new URLSearchParams(params)
    axios.post(path, payload, { params: new_params, responseType: 'arraybuffer' })
      .then(dataAdapter(cb))
      .catch(dataAdapter(errorHandler))
  },
  getDataWithParamsAndBlobViaApi (path, params, cb, errorHandler) {
    const headerObject = {
      'Content-Type': 'application/json'
    }
    const new_params = new URLSearchParams(params)
    axios.get(path, {headers: headerObject, params: new_params, responseType: 'arraybuffer'})
      .then(dataAdapter(cb))
      .catch(dataAdapter(errorHandler))
  },
  putDataViaApi (path, data, cb, errorHandler) {
    axios.put(path, data)
      .then(dataAdapter(cb))
      .catch(dataAdapter(errorHandler))
  },
  putDataWithParamsViaApi (path, cb, errorHandler, params, data) {
    const new_params = new URLSearchParams(params)
    axios.put(path, data, {params: new_params})
      .then(dataAdapter(cb))
      .catch(dataAdapter(errorHandler))
  },
  postImageDataViaApi (path, formData, cb, errorHandler) {
    let headerObject = {
      'Content-Type': 'multipart/form-data'
    }
    axios.post(path, formData, {headers: headerObject})
      .then(dataAdapter(cb))
      .catch(dataAdapter(errorHandler))
  },
  postImageDataWithParamsViaApi (path, formData, params, cb, errorHandler) {
    const headerObject = {
      'Content-Type': 'multipart/form-data'
    }
    const new_params = new URLSearchParams(params)
    axios.post(path, formData, { params: new_params }, {headers: headerObject})
      .then(dataAdapter(cb))
      .catch(dataAdapter(errorHandler))
  },
  deleteDataViaApi (path, cb, errorHandler) {
    axios.delete(path)
      .then(dataAdapter(cb))
      .catch(dataAdapter(errorHandler))
  }
}

// Add a response interceptor
axios.interceptors.response.use(function (response) {
  // Any status code that lie within the range of 2xx cause this function to trigger
  // Do something with response data
  return response;
}, function (error) {
  // Any status codes that falls outside the range of 2xx cause this function to trigger
  // Do something with response error
  console.error('error at interceptor : ', error)
  return Promise.reject(error);
});

export default commonApi
