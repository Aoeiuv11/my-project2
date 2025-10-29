Page({
  data: {
    goods: null
  },
  
  onLoad(options) {
    const eventChannel = this.getOpenerEventChannel();
    
    // 监听acceptData事件获取传递过来的商品数据
    eventChannel.on('acceptData', (data) => {
      console.log('接收到商品数据:', data.goods);
      
      // 验证图片路径是否有效
      const images = data.goods.images || [data.goods.image || ''];
      const validImages = images.filter(img => img && img.trim() !== '');
      
      if (validImages.length === 0) {
        console.error('没有有效的图片路径');
        this.setData({
          loading: false,
          error: true,
          goods: {
            ...data.goods,
            images: ['https://via.placeholder.com/375x375?text=No+Image']
          }
        });
      } else {
        this.setData({
          loading: false,
          goods: {
            ...data.goods,
            images: validImages
          }
        });
      }
    });
    
    // 如果没有接收到数据，使用默认数据
    setTimeout(() => {
      if (this.data.loading) {
        console.warn('未接收到商品数据，使用默认数据');
        this.setData({
          loading: false,
          goods: {
            id: options.id || 0,
            name: '默认商品',
            price: 0,
            images: ['https://via.placeholder.com/375x375?text=Default+Image']
          }
        });
      }
    }, 3000); // 3秒后如果还没数据，显示默认内容
  },
  
  addToCart() {
    const app = getApp()
    app.addToCart(this.data.goods)
    
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    })
  },
  
  
  buyNow() {
    const app = getApp()
    app.addToCart(this.data.goods)
    
    wx.switchTab({
      url: '/pages/cart/cart'
    })
  }
})