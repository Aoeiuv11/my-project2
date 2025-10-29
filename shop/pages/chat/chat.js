Page({
  data: {
    sellerId: "",
    sellerAvatar: "",
    userAvatar: "/assets/other-images/ma2.png",
    messages: [],
    inputMsg: "",
    inputFocus: true,
    scrollToId: ""
  },

  onLoad(options) {
    this.setData({ 
      sellerId: options.sellerId,
      shopName: options.shopName // 新增接收店名参数
    });
    
    // 模拟加载数据（实际应从服务器获取）
    const mockData = {
      shop001: {
        name: "旗舰店", // 新增商家名称
        avatar: "/assets/other-images/ma1.png",
        messages: [
          { id: 1, type: "receive", content: "您好，需要什么帮助？" },
        ]
      },
      shop002: {
        name: "旗舰店", // 新增商家名称
        avatar: "/assets/other-images/ma1.png",
        messages: [
          { id: 2, type: "receive", content: "您好，需要什么帮助？" },
        ]
      },
      shop003: {
        name: "旗舰店", // 新增商家名称
        avatar: "/assets/other-images/ma1.png",
        messages: [
          { id: 3, type: "receive", content: "您好，需要什么帮助？" },
        ]
      },
      shop004: {
        name: "旗舰店", // 新增商家名称
        avatar: "/assets/other-images/ma1.png",
        messages: [
          { id: 4, type: "receive", content: "您好，需要什么帮助？" },
        ]
      },
      shop005: {
        name: "旗舰店", // 新增商家名称
        avatar: "/assets/other-images/ma1.png",
        messages: [
          { id: 5, type: "receive", content: "您好，需要什么帮助？" },
        ]
      },
      shop006: {
        name: "旗舰店", // 新增商家名称
        avatar: "/assets/other-images/ma1.png",
        messages: [
          { id: 6, type: "receive", content: "您好，需要什么帮助？" },
        ]
      }
      // shop002: { ... } // 其他店铺数据
    };
    
    const shop = mockData[options.sellerId];
    if (shop) {
      this.setData({
        sellerAvatar: shop.avatar,
        messages: shop.messages
      }, () => this.scrollToBottom());
    }
  },

  // 消息输入
  inputMsgChange(e) {
    this.setData({ inputMsg: e.detail.value });
  },

  // 发送消息
  sendMessage() {
    const { inputMsg, sellerId, messages } = this.data;
    if (!inputMsg.trim()) return;
    
    const newMsg = {
      id: Date.now(),
      type: "send",
      content: inputMsg.trim()
    };
    
    // 添加到消息列表
    const newMessages = [...messages, newMsg];
    this.setData({
      messages: newMessages,
      inputMsg: "",
      scrollToId: `msg${newMessages.length - 1}`
    });
    
    // 发送服务器（此处模拟）
    wx.request({
      url: "https://your-api.com/send",
      method: "POST",
      data: {
        content: newMsg.content,
        sellerId
      }
    });
    
    // 模拟回复
    setTimeout(() => {
      this.receiveReply("收到！");
    }, 1000);
  },

  // 接收回复（模拟）
  receiveReply(content) {
    const { messages } = this.data;
    const replyMsg = {
      id: Date.now() + 1,
      type: "receive",
      content
    };
    
    const newMessages = [...messages, replyMsg];
    this.setData({
      messages: newMessages,
      scrollToId: `msg${newMessages.length - 1}`
    });
  },

// 新增：返回上一页方法
navigateBack() {
  wx.navigateBack();
},

  // 滚动到底部
  scrollToBottom() {
    const { messages } = this.data;
    if (messages.length > 0) {
      this.setData({
        scrollToId: `msg${messages.length - 1}`
      });
    }
  }
});