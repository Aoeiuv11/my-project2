App({
  globalData: {
    cartList: [], // 购物车数据
    orders: [],   // 订单数据
    userInfo: null, // 用户信息
    goodsList: [
      {
        id: 1,
        name: 'MAGIOPY国际奢侈高档品牌马丁靴女',
        desc: '品牌： MAGIOPY 商品名称：MAGIOPY国际奢侈高档品牌马丁靴女2025新款复古机车靴短筒工装靴英伦风百 M2523黄色单里 34 商品编号：10157802434044 店铺： MAGIOPY女装海外旗舰店 货号：hsdj-MAG-13Z6XhfR6xF-sj 鞋面材质：牛反绒面皮革 鞋跟高度：超高跟(大于8cm)鞋头款式：圆头 适用季节：夏季 上市时间：2025年夏季 流行元素：防水台，车缝线 适用人群：青年 鞋底材质：其他筒高：中筒靴 筒面材质：棉 鞋垫材质：PU(聚氨酯)闭合方式：前系带内里 材质：棉',
        price: 99.9,
        originalPrice: 129.9,
        content:'81%近期好评',
        image: '/assets/other-images/good1.png'
      },
      {
        id: 2,
        name: '大疆（DJI）大疆Pocket3',
        desc: '品牌 大疆（DJI）商品编号 10123889908066 店铺 京甄选数码买手店 适用场景 Vlog，其他 视频拍摄能 4K 60P 分辨率 4K 功能 触屏操作 型号 Osmo Pocket 3 全景拍摄 支持 语言 中文 上市时间 2023-10 充电可拍摄 支持 视频格式 MP4格式 广角拍摄 支持广角拍摄 存储介质 TF（MicroSD）卡 包装清单 暂无',
        content:'99%近期好评',
        price: 3699,
        originalPrice: 5099,
        image: '/assets/other-images/good2.png'
      },
      {
        id: 3,
        name: '充电宝20000毫安自带线',
        desc: '升级版超级快充120W提速3999% 2万毫安',
        price: 77,
        originalPrice: 87,
        content:'89%近期好评',
        image: '/assets/other-images/good3.png'
      },
      {
        id: 4,
        name: '富士（FUJIFILM）XT50 X-T50 XM5 ',
        desc: '品牌 富士（FUJIFILM） 商品编号 10109894778677 店铺 京严选数码买手店 适用对象 入门级 像素 4000-5000万 滤镜直径 58mm 尺寸  APS-C 类型 单镜头套装 镜头卡口 富士X卡口 标准ISO感光度 ISO 250-25600 传感器类型 CMOS 型号 X-T50 有效像素 4020万 包装清单 暂无',
        price: 399.9,
        originalPrice: 499.9,
        content:'95%近期好评',
        image: '/assets/other-images/good4.png'
      }
    ]
  },
  
// 添加订单到全局订单列表
addOrder(order) {
  const orders = this.globalData.orders;
  orders.push(order);
  wx.setStorageSync('orders', orders);
  this.globalData.orders = orders;
  return orders;
},

 // 更新订单状态
 updateOrderStatus(orderId, newStatus) {
  const orders = this.globalData.orders;
  const orderIndex = orders.findIndex(order => order.id === orderId);
  if (orderIndex !== -1) {
    orders[orderIndex].status = newStatus;
    wx.setStorageSync('orders', orders);
    this.globalData.orders = orders;
    return true;
  }
  return false;
},

// 获取特定状态的订单
getOrdersByStatus(status) {
  return this.globalData.orders.filter(order => order.status === status);
},

  // 添加到购物车
  addToCart(goods) {
    const cartList = this.globalData.cartList
    const index = cartList.findIndex(item => item.id === goods.id)
    
    if (index === -1) {
      goods.count = 1
      goods.checked = true
      cartList.push(goods)
    } else {
      cartList[index].count++
    }
    
    wx.setStorageSync('cartList', cartList)
    this.globalData.cartList = cartList
    return cartList
  },
  
  // 更新购物车商品数量
  updateCartItem(id, count) {
    const cartList = this.globalData.cartList
    const index = cartList.findIndex(item => item.id === id)
    
    if (index !== -1) {
      cartList[index].count = count
      if (cartList[index].count <= 0) {
        cartList.splice(index, 1)
      }
    }
    
    wx.setStorageSync('cartList', cartList)
    this.globalData.cartList = cartList
    return cartList
  },
  
  // 删除购物车商品
  removeCartItem(id) {
    const cartList = this.globalData.cartList.filter(item => item.id !== id)
    wx.setStorageSync('cartList', cartList)
    this.globalData.cartList = cartList
    return cartList
  },
  
  // 切换商品选中状态
  toggleCartItemChecked(id) {
    const cartList = this.globalData.cartList
    const index = cartList.findIndex(item => item.id === id)
    
    if (index !== -1) {
      cartList[index].checked = !cartList[index].checked
    }
    
    wx.setStorageSync('cartList', cartList)
    this.globalData.cartList = cartList
    return cartList
  },
  
  // 全选/取消全选
  toggleAllChecked(checked) {
    const cartList = this.globalData.cartList.map(item => {
      item.checked = checked
      return item
    })
    
    wx.setStorageSync('cartList', cartList)
    this.globalData.cartList = cartList
    return cartList
  },
  
  onLaunch() {
    // 初始化购物车和订单数据
    const cartList = wx.getStorageSync('cartList') || [];
    const orders = wx.getStorageSync('orders') || [];
    this.globalData.cartList = cartList;
    this.globalData.orders = orders;
  },
  // 在app.js中监听全局消息
onShow() {
  const _this = this;
  wx.onAppShow(() => {
    if (_this.checkNewMessage) _this.checkNewMessage();
  });
}
})