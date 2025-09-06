// index.js
Page({
  data:{
    msg:'timi',
    nickName:'',
    url:'',
    code:''
  },

  getUserInfo(){
    wx.getUserProfile({
      desc: '获取用户信息',
      success:(res)=>{
        console.log(res.userInfo)
        //为数据赋值,要点按钮允许了才可以
        this.setData({
          nickName:res.userInfo.nickName,
          url:res.userInfo.avatarUrl
        })
      }
      
    })
  },
  wxLogin(){
    wx.login({
      success: (res) => {
        console.log(res.code),
        console.log("aaaa"),
        this.setData({
          code:res.code
        })
      },
      fail: (err) => {
        console.error('登录失败:', err); // 打印错误详情
      }
    })
  },
  sendRequest(){
    wx.request({
      url: 'http://localhost:8080/user/shop/status',
      method:'GET',
      success:(res)=>{
          console.log(res.data)
      }
    })
  }
})
