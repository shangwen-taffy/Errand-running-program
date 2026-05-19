<template>
  <view class="pending-payment-container">
    <view class="empty-section">
      <text class="empty-icon">💳</text>
      <text class="empty-title">暂无待支付订单</text>
      <text class="empty-desc">您还没有需要支付的订单</text>
      <button class="create-btn" @click="goToHome">立即下单</button>
    </view>
  </view>
</template>

<script>
export default {
  methods: {
    goToHome() {
      uni.switchTab({
        url: '/pages/index/index'
      });
    }
  }
};
</script>

<style scoped>
.pending-payment-container {
  background-color: #f8fafb;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40rpx;
}

.empty-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.empty-icon {
  font-size: 120rpx;
  margin-bottom: 32rpx;
}

.empty-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #191c1d;
  margin-bottom: 16rpx;
}

.empty-desc {
  font-size: 28rpx;
  color: #666666;
  margin-bottom: 48rpx;
}

.create-btn {
  background-color: #004954;
  color: #ffffff;
  font-size: 32rpx;
  font-weight: 600;
  padding: 20rpx 40rpx;
  border-radius: 16rpx;
  border: none;
  outline: none;
  transition: all 0.2s;
}

.create-btn:active {
  transform: scale(0.98);
  background-color: #006271;
}
</style>