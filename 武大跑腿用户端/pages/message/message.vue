<template>
  <view class="message-container">
    <!-- Wuhan University Decorations -->
    <view class="wu-decoration"></view>
    <text class="blossom-decoration blossom-1">🌸</text>
    <text class="blossom-decoration blossom-2">🌸</text>
    <text class="blossom-decoration blossom-3">🌸</text>
    
    <!-- Notice Bar -->
    <view class="notice-bar">
      <text class="notice-icon">⚠️</text>
      <text class="notice-text">由于尚文跑腿小程序正在申请营业执照中，暂无法开通直接微信支付功能，因此请用户和骑手自行沟通完成支付：1.添加微信 2.聊天界面直接发送收款码，付款码 3.线下交易</text>
    </view>
    
    <!-- Search Bar -->
    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <input type="text" placeholder="搜索联系人" class="input" @input="onSearch" />
      </view>
    </view>

    <!-- Message List -->
    <view class="message-list">
      <!-- System Notice -->
      <view class="message-item" @click="goToSystemNotice">
        <view class="message-avatar system">
          <text class="avatar-icon">📢</text>
        </view>
        <view class="message-content">
          <view class="message-header">
            <text class="message-title">系统通知</text>
            <view class="time-badge-container">
              <text class="message-time">刚刚</text>
              <view class="message-badge" v-if="systemNoticeCount > 0">{{ systemNoticeCount }}</view>
            </view>
          </view>
          <view class="message-preview">
            <text class="preview-text">您的订单已被骑手接单</text>
          </view>
        </view>
      </view>

      <!-- Official Service -->
      <view class="message-item" @click="goToOfficialService">
        <view class="message-avatar service">
          <text class="avatar-icon">💬</text>
        </view>
        <view class="message-content">
          <view class="message-header">
            <text class="message-title">官方客服</text>
            <view class="time-badge-container">
              <text class="message-time">10:30</text>
              <view class="message-badge" v-if="serviceNoticeCount > 0">{{ serviceNoticeCount }}</view>
            </view>
          </view>
          <view class="message-preview">
            <text class="preview-text">您好，请问有什么可以帮助您的？</text>
          </view>
        </view>
      </view>

      <!-- Rider Chat List -->
      <view 
        v-for="order in orders" 
        :key="order._id" 
        class="message-item" 
        @click="goToRiderChat(order._id, order.riderName)"
      >
        <view class="message-avatar rider">
          <text class="avatar-icon">🚴</text>
        </view>
        <view class="message-content">
          <view class="message-header">
            <text class="message-title">骑手 - {{ order.riderName || '未知' }}</text>
            <view class="time-badge-container">
              <text class="message-time">{{ formatTime(order.createdAt) }}</text>
            </view>
          </view>
          <view class="message-preview">
            <text class="preview-text">{{ getOrderTypeText(order.type) }} - ¥{{ order.price }}</text>
          </view>
        </view>
      </view>

      <!-- Empty State -->
      <view v-if="orders.length === 0" class="empty-state">
        <text class="empty-icon">💭</text>
        <text class="empty-text">暂无联系人</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      systemNoticeCount: 1,
      serviceNoticeCount: 0,
      searchText: '',
      orders: []
    };
  },
  onLoad() {
    // 加载订单数据
    this.loadOrders();
  },
  methods: {
    onSearch(e) {
      this.searchText = e.detail.value;
      // 这里可以添加搜索逻辑
    },
    loadOrders() {
      // 从云对象获取订单列表
      uni.showLoading({ title: '加载联系人中...' });
      const orderCloud = uniCloud.importObject('order');
      orderCloud.getUserOrders()
        .then((res) => {
          uni.hideLoading();
          if (res.errCode === 0) {
            // 过滤出已接单的订单
            this.orders = res.data.filter(order => 
              order.status === 'accepted' || 
              order.status === 'delivered' || 
              order.status === 'completed'
            );
          } else {
            uni.showToast({
              title: '加载联系人失败',
              icon: 'none'
            });
          }
        })
        .catch((err) => {
          uni.hideLoading();
          console.error('获取订单失败:', err);
          uni.showToast({
            title: '网络错误，请稍后重试',
            icon: 'none'
          });
        });
    },
    formatTime(timestamp) {
      // 格式化时间
      if (!timestamp) return '';
      const date = new Date(timestamp);
      const now = new Date();
      const diff = now - date;
      const days = Math.floor(diff / (24 * 60 * 60 * 1000));
      
      if (days === 0) {
        return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
      } else if (days === 1) {
        return '昨天 ' + date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
      } else if (days < 7) {
        return days + '天前';
      } else {
        return date.toLocaleDateString('zh-CN');
      }
    },
    getOrderTypeText(type) {
      // 获取订单类型文本
      const typeMap = {
        express: '取快递',
        food: '拿外卖',
        queue: '帮排队',
        buy: '帮买'
      };
      return typeMap[type] || type;
    },
    goToSystemNotice() {
      uni.navigateTo({
        url: '/pages/system-notice/system-notice'
      });
    },
    goToOfficialService() {
      uni.navigateTo({
        url: '/pages/official-service/official-service'
      });
    },
    goToRiderChat(orderId, riderName) {
      uni.navigateTo({
        url: `/pages/rider-chat/rider-chat?id=${orderId}&riderName=${encodeURIComponent(riderName)}`
      });
    }
  }
};
</script>

<style scoped>
.message-container {
  background-color: transparent;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

/* Wuhan University Decoration */
.wu-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 200rpx;
  background: linear-gradient(to bottom, rgba(108, 168, 175, 0.1), transparent);
  pointer-events: none;
  z-index: 1;
}

/* Cherry Blossom Elements */
.blossom-decoration {
  position: absolute;
  font-size: 24rpx;
  color: rgba(255, 182, 193, 0.5);
  pointer-events: none;
  z-index: 1;
}

.blossom-1 {
  top: 10%;
  left: 5%;
  transform: rotate(15deg);
}

.blossom-2 {
  top: 8%;
  right: 8%;
  transform: rotate(-10deg);
  font-size: 20rpx;
}

.blossom-3 {
  bottom: 20%;
  left: 10%;
  transform: rotate(5deg);
}

.notice-bar {
  background-color: #fff7e6;
  border: 1rpx solid #ffd591;
  border-radius: 12rpx;
  padding: 16rpx 20rpx;
  margin: 20rpx;
  display: flex;
  align-items: flex-start;
  gap: 12rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.notice-icon {
  font-size: 28rpx;
  margin-top: 2rpx;
  flex-shrink: 0;
}

.notice-text {
  flex: 1;
  font-size: 26rpx;
  color: #d46b08;
  line-height: 36rpx;
}

.search-bar {
  padding: 20rpx;
  background-color: #BBD5C8;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.search-input {
  display: flex;
  align-items: center;
  background-color: #E6F7FF;
  border-radius: 20rpx;
  padding: 16rpx 20rpx;
}

.search-icon {
  font-size: 28rpx;
  color: #999999;
  margin-right: 16rpx;
}

.input {
  flex: 1;
  font-size: 28rpx;
  color: #333333;
  background-color: transparent;
  border: none;
  outline: none;
}

.input::placeholder {
  color: #999999;
}

.message-list {
  padding: 20rpx;
}

.message-item {
  display: flex;
  align-items: center;
  background-color: #BBD5C8;
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  transition: transform 0.2s;
}

.message-item:active {
  transform: scale(0.98);
}

.message-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 24rpx;
  flex-shrink: 0;
}

.message-avatar.system {
  background-color: #e6f7ff;
}

.message-avatar.service {
  background-color: #f6ffed;
}

.message-avatar.rider {
  background-color: #fafafa;
  border: 1rpx solid #e0e0e0;
}

.avatar-icon {
  font-size: 40rpx;
}

.avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.message-content {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8rpx;
}

.message-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #191c1d;
}

.time-badge-container {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.message-time {
  font-size: 24rpx;
  color: #999999;
  line-height: 40rpx;
  display: flex;
  align-items: center;
  height: 40rpx;
}

.message-preview {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-text {
  font-size: 28rpx;
  color: #666666;
  line-height: 40rpx;
}

.message-badge {
  background-color: #ff4d4f;
  color: #ffffff;
  font-size: 24rpx;
  font-weight: 600;
  min-width: 40rpx;
  height: 40rpx;
  border-radius: 20rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 12rpx;
  margin: 0;
}
</style>