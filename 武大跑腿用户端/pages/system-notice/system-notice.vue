<template>
  <view class="system-notice-container">
    <view class="notice-list">
      <view class="notice-item" v-for="(notice, index) in notices" :key="index">
        <view class="notice-content">
          <text class="notice-title">{{ notice.title }}</text>
          <text class="notice-desc">{{ notice.desc }}</text>
          <text class="notice-time">{{ notice.time }}</text>
        </view>
      </view>
    </view>
    
    <view class="empty-section" v-if="notices.length === 0">
      <text class="empty-icon">📢</text>
      <text class="empty-title">暂无系统通知</text>
      <text class="empty-desc">您还没有收到系统通知</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      notices: [
        {
          title: '订单状态更新',
          desc: '您的外卖代取订单已被骑手接单',
          time: '刚刚'
        },
        {
          title: '服务提醒',
          desc: '您的订单即将超时，请及时处理',
          time: '10分钟前'
        },
        {
          title: '系统维护通知',
          desc: '系统将于今晚23:00-次日01:00进行维护，期间服务可能受影响',
          time: '2小时前'
        }
      ]
    };
  }
};
</script>

<style scoped>
.system-notice-container {
  background-color: #f8fafb;
  min-height: 100vh;
  padding: 20rpx;
}

.notice-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.notice-item {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 2rpx 16rpx rgba(0, 0, 0, 0.05);
  transition: all 0.2s;
}

.notice-item:active {
  transform: scale(0.98);
}

.notice-content {
  display: flex;
  flex-direction: column;
}

.notice-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #191c1d;
  margin-bottom: 8rpx;
}

.notice-desc {
  font-size: 28rpx;
  color: #666666;
  margin-bottom: 16rpx;
  line-height: 40rpx;
}

.notice-time {
  font-size: 24rpx;
  color: #999999;
  align-self: flex-end;
}

.empty-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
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
}
</style>