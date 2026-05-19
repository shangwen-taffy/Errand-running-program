<template>
  <view class="settings-container">
    <view class="settings-section">
      <text class="section-title">账号设置</text>
      <view class="setting-item" @click="handleSetting('account')">
        <text class="setting-text">账号与安全</text>
        <text class="setting-arrow">→</text>
      </view>
      <view class="setting-item" @click="handleSetting('password')">
        <text class="setting-text">修改密码</text>
        <text class="setting-arrow">→</text>
      </view>
    </view>
    
    <view class="settings-section">
      <text class="section-title">通用设置</text>
      <view class="setting-item" @click="handleSetting('notification')">
        <text class="setting-text">通知设置</text>
        <text class="setting-arrow">→</text>
      </view>
      <view class="setting-item" @click="handleSetting('language')">
        <text class="setting-text">语言设置</text>
        <text class="setting-arrow">→</text>
      </view>
      <view class="setting-item" @click="handleSetting('about')">
        <text class="setting-text">关于我们</text>
        <text class="setting-arrow">→</text>
      </view>
    </view>
    
    <view class="settings-section">
      <text class="section-title">其他</text>
      <view class="setting-item" @click="handleSetting('privacy')">
        <text class="setting-text">隐私政策</text>
        <text class="setting-arrow">→</text>
      </view>
      <view class="setting-item" @click="handleSetting('terms')">
        <text class="setting-text">用户协议</text>
        <text class="setting-arrow">→</text>
      </view>
    </view>
    
    <button class="logout-btn" @click="logout">退出登录</button>
  </view>
</template>

<script>
export default {
  methods: {
    handleSetting(type) {
      uni.showToast({
        title: `${type}功能开发中`,
        icon: 'none'
      });
    },
    logout() {
      uni.showModal({
        title: '退出登录',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            // 清除登录状态
            uni.removeStorageSync('isLoggedIn');
            uni.removeStorageSync('userInfo');
            
            uni.showToast({
              title: '已退出登录',
              icon: 'success'
            });
            setTimeout(() => {
              uni.switchTab({
                url: '/pages/mine/mine'
              });
            }, 1500);
          }
        }
      });
    }
  }
};
</script>

<style scoped>
.settings-container {
  background-color: #f8fafb;
  min-height: 100vh;
  padding: 20rpx;
}

.settings-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  margin-bottom: 32rpx;
  padding: 20rpx 0;
  box-shadow: 0 2rpx 16rpx rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #666666;
  margin-bottom: 16rpx;
  padding: 0 24rpx;
  display: block;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx;
  transition: background-color 0.2s;
}

.setting-item:active {
  background-color: #f5f5f5;
}

.setting-text {
  font-size: 32rpx;
  color: #191c1d;
}

.setting-arrow {
  font-size: 32rpx;
  color: #999999;
}

.logout-btn {
  background-color: #ff4d4f;
  color: #ffffff;
  font-size: 32rpx;
  font-weight: 600;
  padding: 24rpx;
  border-radius: 16rpx;
  border: none;
  outline: none;
  transition: all 0.2s;
  margin-top: 64rpx;
}

.logout-btn:active {
  transform: scale(0.98);
  background-color: #ff7875;
}
</style>