Page({
  data: {
    messageList: []
  },

  onLoad() {
    // 模拟数据（实际应用中应使用wx.request获取）
    const mockData = [
      {
        id: 1,
        sellerId: "shop001",
        sellerName: "旗舰店A",
        sellerAvatar: "/assets/other-images/ma1.png",
        lastMessage: "您好，需要什么帮助？",
        lastTime: "10:20",
        unread: 3
      },
      {
        id: 2,
        sellerId: "shop002",
        sellerName: "品牌店B",
        sellerAvatar: "/assets/other-images/ma1.png",
        lastMessage: "您好，需要什么帮助？",
        lastTime: "昨天",
        unread: 0
      },
      {
        id: 3,
        sellerId: "shop003",
        sellerName: "旗舰店C",
        sellerAvatar: "/assets/other-images/ma1.png",
        lastMessage: "您好，需要什么帮助？",
        lastTime: "10:20",
        unread: 0
      },
      {
        id: 4,
        sellerId: "shop004",
        sellerName: "旗舰店D",
        sellerAvatar: "/assets/other-images/ma1.png",
        lastMessage: "您好，需要什么帮助？",
        lastTime: "10:20",
        unread: 0
      },
      {
        id: 5,
        sellerId: "shop005",
        sellerName: "旗舰店E",
        sellerAvatar: "/assets/other-images/ma1.png",
        lastMessage: "您好，需要什么帮助？",
        lastTime: "10:20",
        unread: 0
      },
      {
        id: 6,
        sellerId: "shop006",
        sellerName: "旗舰店F",
        sellerAvatar: "/assets/other-images/ma1.png",
        lastMessage: "您好，需要什么帮助？",
        lastTime: "10:20",
        unread: 0
      },
    ];
    
    this.setData({ messageList: mockData });
  },

  // 跳转到聊天页面
  openChat(e) {
    const sellerId = e.currentTarget.dataset.seller;
    const seller = this.data.messageList.find(item => item.sellerId === sellerId);
    
    wx.navigateTo({
      url: `/pages/chat/chat?sellerId=${sellerId}&shopName=${seller.sellerName}`
    });
    
    // 清空该会话未读（实际项目应发请求到服务器）
    const index = this.data.messageList.findIndex(item => item.sellerId === sellerId);
    if (index !== -1) {
      const key = `messageList[${index}].unread`;
      this.setData({ [key]: 0 });
    }
  }
});