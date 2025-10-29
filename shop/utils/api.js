const baseUrl = 'https://your-api-domain.com/api'

export const request = (url, method, data) => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: baseUrl + url,
      method,
      data,
      success: (res) => {
        if (res.data.code === 0) {
          resolve(res.data.data)
        } else {
          reject(res.data.message)
        }
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

export const getGoodsList = () => {
  return request('/goods/list', 'GET')
}

export const getGoodsDetail = (id) => {
  return request(`/goods/detail?id=${id}`, 'GET')
}

export const submitOrder = (orderData) => {
  return request('/order/submit', 'POST', orderData)
}

