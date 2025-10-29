Page({
  data: {
    cartList: [],
    isAllChecked: false,
    totalPrice: 0,
    checkedCount: 0
  },
  
  onShow() {
    const app = getApp()
    this.setData({
      cartList: app.globalData.cartList
    })
    this.calculate()
  },
  
  calculate() {
    const cartList = this.data.cartList
    let totalPrice = 0
    let checkedCount = 0
    let isAllChecked = cartList.length > 0
    
    cartList.forEach(item => {
      if (item.checked) {
        totalPrice += item.price * item.count
        checkedCount += item.count
      }
      if (!item.checked) {
        isAllChecked = false
      }
    })
    
    this.setData({
      totalPrice: totalPrice.toFixed(2),
      checkedCount,
      isAllChecked
    })
  },
  
  toggleChecked(e) {
    const id = e.currentTarget.dataset.id
    const app = getApp()
    app.toggleCartItemChecked(id)
    this.setData({
      cartList: app.globalData.cartList
    })
    this.calculate()
  },
  
  increaseCount(e) {
    const id = e.currentTarget.dataset.id
    const app = getApp()
    const item = app.globalData.cartList.find(item => item.id === id)
    app.updateCartItem(id, item.count + 1)
    this.setData({
      cartList: app.globalData.cartList
    })
    this.calculate()
  },
  
  decreaseCount(e) {
    const id = e.currentTarget.dataset.id
    const app = getApp()
    const item = app.globalData.cartList.find(item => item.id === id)
    app.updateCartItem(id, item.count - 1)
    this.setData({
      cartList: app.globalData.cartList
    })
    this.calculate()
  },
  
  removeItem(e) {
    const id = e.currentTarget.dataset.id
    const app = getApp()
    app.removeCartItem(id)
    this.setData({
      cartList: app.globalData.cartList
    })
    this.calculate()
  },
  
  toggleAllChecked() {
    const app = getApp()
    app.toggleAllChecked(!this.data.isAllChecked)
    this.setData({
      cartList: app.globalData.cartList,
      isAllChecked: !this.data.isAllChecked
    })
    this.calculate()
  },
  
  checkout() {
    if (this.data.checkedCount === 0) {
      wx.showToast({ title: '请选择商品', icon: 'none' });
      return;
    }
    
    wx.showModal({
      title: '提示',
      content: '确认结算选中的商品吗？',
      success: (res) => {
        if (res.confirm) {
          const app = getApp();
          const checkedItems = app.globalData.cartList.filter(item => item.checked);
          
          // 生成订单
          const newOrder = {
            id: Date.now(), // 使用时间戳作为订单ID
            orderId: 'B' + Date.now().toString().substring(5),
            createTime: new Date().toLocaleString(),
            status: 'shipped', // 直接设置为待收货状态
            totalAmount: this.data.totalPrice,
            productCount: this.data.checkedCount,
            products: checkedItems.map(item => ({
              id: item.id,
              name: item.name,
              price: item.price,
              quantity: item.count,
              image: item.image
            }))
          };
          
          // 添加订单到全局
          app.addOrder(newOrder);
          
          // 从购物车移除已结算商品
          app.globalData.cartList = app.globalData.cartList.filter(item => !item.checked);
          wx.setStorageSync('cartList', app.globalData.cartList);
          
          this.setData({
            cartList: app.globalData.cartList
          });
          
          this.calculate();
          
          wx.showToast({
            title: '结算成功！',
            icon: 'success',
            duration: 2000,
            success: () => {
              // 可选：跳转到订单页面
              wx.switchTab({ url: '/pages/order/order' });
            }
          });
        }
      }
    });
  },
  
  goToIndex() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})