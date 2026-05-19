<template>
  <view class="identity-auth-container">
    <view class="form-section">
      <text class="section-title">身份认证</text>
      <view class="form-item">
        <text class="form-label">姓名</text>
        <input type="text" class="form-input" placeholder="请输入真实姓名" v-model="authInfo.name" />
      </view>
      <view class="form-item">
        <text class="form-label">校园卡学号</text>
        <input type="text" class="form-input" placeholder="请输入校园卡学号" v-model="authInfo.studentId" />
      </view>
      <button class="submit-btn" @click="submitAuth">提交认证</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      authInfo: {
        name: '',
        studentId: ''
      }
    };
  },
  methods: {
    submitAuth() {
      if (!this.authInfo.name || !this.authInfo.studentId) {
        uni.showToast({
          title: '请填写完整信息',
          icon: 'none'
        });
        return;
      }
      
      // 验证学号格式：13位数字
      const studentIdRegex = /^\d{13}$/;
      if (!studentIdRegex.test(this.authInfo.studentId)) {
        uni.showToast({
          title: '学号必须是13位数字',
          icon: 'none'
        });
        return;
      }
      // 保存认证信息到本地存储
      uni.setStorageSync('authInfo', this.authInfo);
      
      // 更新用户信息中的学号
      const userInfo = uni.getStorageSync('userInfo') || {};
      userInfo.nickname = this.authInfo.name;
      userInfo.studentId = this.authInfo.studentId;
      uni.setStorageSync('userInfo', userInfo);
      
      uni.showToast({
        title: '认证提交成功',
        icon: 'success'
      });
      setTimeout(() => {
        uni.navigateBack();
      }, 1500);
    }
  }
};
</script>

<style scoped>
.identity-auth-container {
  background-color: #f8fafb;
  min-height: 100vh;
  padding: 20rpx;
}

.form-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 40rpx;
  box-shadow: 0 2rpx 16rpx rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #191c1d;
  margin-bottom: 40rpx;
  display: block;
  text-align: center;
}

.form-item {
  margin-bottom: 32rpx;
}

.form-label {
  font-size: 32rpx;
  font-weight: 500;
  color: #191c1d;
  margin-bottom: 16rpx;
  display: block;
}

.form-input {
  width: 100%;
  height: 90rpx;
  background-color: #f5f5f5;
  border-radius: 16rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
  color: #333333;
  border: none;
  outline: none;
  box-sizing: border-box;
}

.submit-btn {
  width: 100%;
  height: 90rpx;
  background-color: #6CA8AF;
  color: #ffffff;
  font-size: 32rpx;
  font-weight: 600;
  border-radius: 16rpx;
  border: none;
  outline: none;
  margin-top: 40rpx;
  transition: all 0.2s;
}

.submit-btn:active {
  transform: scale(0.98);
  background-color: #5A98A0;
}
</style>