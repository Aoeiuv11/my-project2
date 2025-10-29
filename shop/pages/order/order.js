Page({
  data: {
    currentTab: 0,
    refreshing: false,
    tabs: [
      { title: "全部", status: "all", count: 0, orders: [] },
      { title: "待付款", status: "unpaid", count: 0, orders: [] },
      { title: "待发货", status: "unsent", count: 0, orders: [] },
      { title: "待收货", status: "shipped", count: 0, orders: [] },
      { title: "待评价", status: "unreviewed", count: 0, orders: [] },
      { title: "售后", status: "refund", count: 0, orders: [] }
    ],
    reviewModalVisible: false,
    currentReviewOrderId: null,
    reviewContent: '',
    reviewRating: 0
  },

  // 新增返回上一页方法
  navigateBack: function() {
    wx.navigateBack({
      delta: 1
    });
  },

  onLoad: function(options) {
    const status = options.status || "all";
    const index = this.data.tabs.findIndex(tab => tab.status === status);
    if (index !== -1) this.setData({ currentTab: index });
    this.loadOrders();
  },

  // 加载真实订单数据
  loadOrders: function() {
    wx.showLoading({ title: '加载中...', mask: true });
    
    const app = getApp();
    const allOrders = app.globalData.orders;
    
    const updatedTabs = this.data.tabs.map(tab => {
      if (tab.status === "all") {
        // 对全部订单进行排序：已完成订单置顶，其他按原始顺序
      const sortedOrders = [...allOrders].sort((a, b) => {
        if (a.status === 'completed' && b.status !== 'completed') return -1;
        if (a.status !== 'completed' && b.status === 'completed') return 1;
        return 0; // 其他保持原顺序
      });
        return {
          ...tab,
          orders: sortedOrders,
          count: allOrders.length
        };
      } else {
        const filtered = allOrders.filter(order => order.status === tab.status);
        return {
          ...tab,
          orders: [...filtered],
          count: filtered.length
        };
      }
    });
    
    this.setData({
      tabs: updatedTabs,
      refreshing: false
    });
    
    wx.hideLoading();
  },

  

  // 切换选项卡
  switchTab: function(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      currentTab: index
    });
  },

  // swiper滑动事件
  swiperChange: function(e) {
    const current = e.detail.current;
    this.setData({
      currentTab: current
    });
  },

  // 下拉刷新
  onRefresh: function() {
    this.setData({
      refreshing: true
    });
    this.loadOrders();
  },

  // 操作按钮处理函数
  payOrder: function(e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '支付订单中...',
      icon: 'none'
    });
    
    // 这里实现支付逻辑
    setTimeout(() => {
      wx.showToast({
        title: '支付成功！',
        icon: 'success'
      });
      
      // 重新加载订单数据
      this.loadOrders();
    }, 1500);
  },

  cancelOrder: function(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '取消订单',
      content: '确定要取消该订单吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '订单已取消',
            icon: 'success'
          });
          
          // 重新加载订单数据
          this.loadOrders();
        }
      }
    });
  },

   // 确认收货
   confirmReceive: function(e) {
    const id = e.currentTarget.dataset.id;
    const _this = this;
    wx.showModal({
      title: '确认收货',
      content: '请确认您已收到商品',
      success: (res) => {
        if (res.confirm) {
          const app = getApp();
          // 更新订单状态为待评价
          const success = app.updateOrderStatus(id, 'unreviewed');
          if (success) {
            wx.showToast({
              title: '确认成功！',
              icon: 'success'
            });
            // 重新加载订单数据
            _this.loadOrders();
          }
        }
      }
    });
  },

  viewLogistics: function(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      // url: '/pages/logistics/logistics?orderId=' + id
    });
  },

  useProduct: function(e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '商品已使用！',
      icon: 'success'
    });
    
    // 重新加载订单数据
    this.loadOrders();
  },

  reviewOrder: function(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({
      reviewModalVisible: true,
      currentReviewOrderId: id,
      reviewContent: '',
      reviewRating: 0
    });
  },

  // 隐藏评价弹窗
  hideReviewModal: function() {
    this.setData({
      reviewModalVisible: false
    });
  },

  // 处理评价内容输入
  handleReviewInput: function(e) {
    this.setData({
      reviewContent: e.detail.value
    });
  },

  // 处理评分选择
  selectRating: function(e) {
    const rating = e.currentTarget.dataset.rating;
    this.setData({
      reviewRating: rating
    });
  },

  // 提交评价
  submitReview: function() {
    const { currentReviewOrderId, reviewContent, reviewRating } = this.data;
    
    if (!reviewRating) {
      wx.showToast({
        title: '请选择评分',
        icon: 'none'
      });
      return;
    }
    
    wx.showLoading({ title: '提交中...', mask: true });
    
    const app = getApp();
    // 更新订单状态为"completed"（完成）
    const success = app.updateOrderStatus(currentReviewOrderId, 'completed');
    
    if (success) {
      // 这里可以添加保存评价内容到服务器的逻辑
      wx.showToast({
        title: '评价成功',
        icon: 'success'
      });
      
      this.setData({
        reviewModalVisible: false
      });
      
      // 重新加载订单数据
      this.loadOrders();
    } else {
      wx.showToast({
        title: '评价失败，请重试',
        icon: 'none'
      });
    }
    
    wx.hideLoading();
  },

  viewRefundProgress: function(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      // url: '/pages/refund/refund?orderId=' + id
    });
  },

  goShopping: function() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  }
});