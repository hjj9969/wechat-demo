// app.js
App({
  onLaunch: function() {
    this.login()  // 调用登录方法
  },
  
  login: function() {
    wx.login({
      success: (res) => {
        console.log("code: ", res.code);
        
        // 发送code到服务器
        wx.request({
          url: 'http://localhost:8080/user/user/login', // 替换为你的后端接口
          method: 'POST',
          data: {
            code: res.code  // 携带微信code
          },
          success: (res) => {
            console.log('请求成功', res.data);
            // 这里处理登录成功逻辑（如存储token）
          },
          fail: (error) => {
            console.error('请求失败', error);
          }
        });
      },
      fail: (err) => {
        console.error('微信登录失败', err);
      }
    });
  }
})