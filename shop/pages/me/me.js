Page({
  data: {
    userInfo: {}, // 用户信息
    couponCount: 5, // 优惠券数量
    favoritesCount: 23, // 商品收藏数量
    shopFollowCount: 6, // 店铺关注数量
    browseHistoryCount: 87, // 浏览记录数量
  },

  onLoad() {
    // 尝试获取用户信息
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.setData({ userInfo });
    }
    
    // 获取其他统计数据
    this.fetchUserStats();
  },
  
  // 获取用户统计数据
  fetchUserStats() {
    // 模拟API请求，实际项目中替换为wx.request
    setTimeout(() => {
      this.setData({
        couponCount: wx.getStorageSync('couponCount') || 5,
        favoritesCount: wx.getStorageSync('favoritesCount') || 23,
        shopFollowCount: wx.getStorageSync('shopFollowCount') || 6,
        browseHistoryCount: wx.getStorageSync('browseHistoryCount') || 87
      });
    }, 300);
  },
  
  // 获取用户信息回调
  getUserInfo(e) {
    const userInfo = e.detail.userInfo;
    if (userInfo) {
      wx.setStorageSync('userInfo', userInfo);
      this.setData({ userInfo });
    }
  },
  
  // 导航到对应页面
  navigateTo(e) {
    const url = e.currentTarget.dataset.url;
    wx.navigateTo({ url });
  },
  
  
  contactService() {
    wx.makePhoneCall({
      phoneNumber: '13800138000'
    })
  }
})