Page({
  data: {
    searchValue: '', // 添加搜索值绑定
    bannerList: [
    {
      id: 1,
      image: '/assets/other-images/good1.png',
      link: '/pages/detail/detail?id=1'
    },
    {
      id: 2,
      image: '/assets/other-images/good1.png',
      link: '/pages/detail/detail?id=2'
    },
    {
      id: 3,
      image: '/assets/other-images/good1.png',
      link: '/pages/detail/detail?id=3'
    }
  ],
    goodsList: [] // 初始化为空数组，将从全局数据加载
  },
  
  onLoad() {
    // 从全局变量获取商品数据
    const app = getApp();
    
    // 将全局商品数据设置到页面 data 中
    this.setData({
      goodsList: app.globalData.goodsList
    });
    
    // 您也可以在这里请求商品列表数据（如果需要从后端获取）
    // 例如：this.fetchGoodsList();
  },

// 新增：处理输入事件（必须添加）
onSearchInput(e) {
  this.setData({
    searchValue: e.detail.value
  });
},

   // 修改后的搜索方法
  doSearch() {
    // 1. 检查搜索值
    const keyword = this.data.searchValue.trim();
    console.log('搜索关键词:', keyword); // 调试用
    
    if (!keyword) {
      wx.showToast({
        title: '请输入搜索内容',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    // 2. 打印调试信息
    console.log('准备跳转到搜索页面', keyword);
    
    // 3. 跳转逻辑
    wx.navigateTo({
      url: `/pages/search/search?keyword=${encodeURIComponent(keyword)}`,
      success(res) {
        console.log('页面跳转成功');
      },
      fail(err) {
        console.error('页面跳转失败', err);
      }
    });
  },
  
  navigateToDetail(e) {
    const item = e.currentTarget.dataset.item // 获取点击的商品对象
    wx.navigateTo({
      url: `/pages/detail/detail?id=${item.id}`,
      success: function(res) {
        // 通过eventChannel传递完整商品数据
        res.eventChannel.emit('acceptData', { 
          goods:item,
            
          
        })
      }
    })
  },
  
  addToCart(e) {
    const item = e.currentTarget.dataset.item
    const app = getApp()
    app.addToCart(item)
    
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    })
  }
})