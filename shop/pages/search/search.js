Page({
  data: {
    keyword: '',
    searchResult: [],
    isLoading: true
  },
  
  onLoad(options) {
    const keyword = decodeURIComponent(options.keyword);
    this.setData({ keyword }, () => {
      this.searchGoods(keyword);
    });
  },
  
  // 执行搜索
  searchGoods(keyword) {
    // 获取应用全局商品数据
    const app = getApp();

    // 模拟搜索过程，实际开发中通常是API请求
    setTimeout(() => {
      const goodsList = app.globalData.goodsList || [];
      
      // 过滤商品（名称、描述、内容）
      const result = goodsList.filter(item => 
        item.name.includes(keyword) || 
        item.desc.includes(keyword) || 
        item.content.includes(keyword)
      );
      
      this.setData({
        searchResult: result,
        isLoading: false
      });
    }, 500); // 模拟延迟
  },
  
  // 商品详情跳转
  navigateToDetail(e) {
    const item = e.currentTarget.dataset.item;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${item.id}`,
      success: function(res) {
        res.eventChannel.emit('acceptData', { goods: item });
      }
    });
  },
  
  // 加入购物车
  addToCart(e) {
    const item = e.currentTarget.dataset.item;
    const app = getApp();
    app.addToCart(item);
    
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    });
  },
  
  // 清空搜索
  clearSearch() {
    wx.navigateBack();
  }
})