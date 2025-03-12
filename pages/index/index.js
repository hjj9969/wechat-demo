// index.js
Page({
  data:{
    msg:'timi'
  },

  getUserInfo(){
    wx.getUserProfile({
      desc: '获取用户信息',
      success:(res)=>{
        console.log(res.userInfo)
      }
    })
  }
})
