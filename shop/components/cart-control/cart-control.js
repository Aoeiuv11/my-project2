Component({
  properties: {
    count: {
      type: Number,
      value: 1
    }
  },
  
  methods: {
    decrease() {
      if (this.data.count > 1) {
        this.setData({
          count: this.data.count - 1
        })
        this.triggerEvent('change', { count: this.data.count - 1 })
      }
    },
    
    increase() {
      this.setData({
        count: this.data.count + 1
      })
      this.triggerEvent('change', { count: this.data.count + 1 })
    }
  }
})