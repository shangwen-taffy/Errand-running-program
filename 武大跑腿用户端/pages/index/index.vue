<template>
  <view class="home-container">
    <!-- Cherry Blossom Decorations -->
    <view class="static-blossoms">
      <text class="static-blossom" :style="{left: '10%', top: '20%', animationDelay: '0s'}">🌸</text>
      <text class="static-blossom" :style="{left: '30%', top: '15%', animationDelay: '2s'}">🌸</text>
      <text class="static-blossom" :style="{left: '70%', top: '25%', animationDelay: '1s'}">🌸</text>
      <text class="static-blossom" :style="{left: '90%', top: '30%', animationDelay: '3s'}">🌸</text>
      <text class="static-blossom" :style="{left: '20%', top: '60%', animationDelay: '4s'}">🌸</text>
      <text class="static-blossom" :style="{left: '60%', top: '55%', animationDelay: '2.5s'}">🌸</text>
      <text class="static-blossom" :style="{left: '80%', top: '70%', animationDelay: '1.5s'}">🌸</text>
    </view>
    
    <!-- Hero Section -->
    <view class="hero-section">
      <view class="hero-content">
        <view class="hero-title">珞珈山下的<br/>贴心跑腿</view>
        <view class="hero-subtitle">专业、高效、懂武大的校内即时配送服务</view>
        <view class="hero-tag">
          <text class="tag-icon">⚡</text>
          <text class="tag-text">开学特惠 服务五折起</text>
        </view>
      </view>
    </view>

    <!-- Service Bento Grid -->
    <view class="service-section">
      <!-- Delivery -->
      <view class="service-item" @click="goToExpress">
        <view class="service-icon blue">
          <text class="icon-text">📦</text>
        </view>
        <view class="service-info">
          <text class="service-title">取快递</text>
          <text class="service-desc">代领寄件 省时省力</text>
        </view>
      </view>

      <!-- Food -->
      <view class="service-item" @click="goToFood">
        <view class="service-icon orange">
          <text class="icon-text">🍔</text>
        </view>
        <view class="service-info">
          <text class="service-title">拿外卖</text>
          <text class="service-desc">食堂外卖 送货上门</text>
        </view>
      </view>

      <!-- Queue -->
      <view class="service-item" @click="goToQueue">
        <view class="service-icon green">
          <text class="icon-text">👥</text>
        </view>
        <view class="service-info">
          <text class="service-title">帮排队</text>
          <text class="service-desc">万林校医 暖心代劳</text>
        </view>
      </view>

      <!-- Purchase -->
      <view class="service-item" @click="goToShopping">
        <view class="service-icon purple">
          <text class="icon-text">🛍️</text>
        </view>
        <view class="service-info">
          <text class="service-title">帮买</text>
          <text class="service-desc">校内超市 随叫随到</text>
        </view>
      </view>
    </view>

    <!-- Active Order Status Card -->
    <view class="order-section" @click="goToOrder" v-if="latestOrder">
      <view class="order-card">
        <view class="order-info">
          <view class="rider-info">
            <view class="rider-avatar">
              <text class="avatar-icon">🚴</text>
            </view>
            <view class="order-details">
              <text class="order-type">{{ latestOrder.type }} • {{ latestOrder.status }}</text>
              <text class="order-number">{{ latestOrder.orderNo }}</text>
            </view>
          </view>
          <text class="order-tag">樱花极速</text>
        </view>
        <!-- Custom Progress Bar -->
        <view class="progress-section">
          <view class="progress-bar">
            <!-- Progress Highlight -->
            <view class="progress-fill"></view>
            <!-- Status Nodes -->
            <view class="progress-node active">
              <view class="node-dot"></view>
              <text class="node-label">下单</text>
            </view>
            <view class="progress-node active">
              <view class="node-dot"></view>
              <text class="node-label">接单</text>
            </view>
            <view class="progress-node active">
              <view class="node-dot"></view>
              <text class="node-label">取件</text>
            </view>
            <view class="progress-node">
              <view class="node-dot"></view>
              <text class="node-label">送达</text>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- Floating Action Button -->
    <button class="fab" @click="showCreateMenu">
      <text class="icon-text">+</text>
    </button>
  </view>
</template>

<script>
export default {
  data() {
    return {
      title: '武汉大学校园服务',
      latestOrder: null
    };
  },
  onShow() {
    // 加载最新订单数据
    this.loadLatestOrder();
  },
  methods: {
    goToExpress() {
      uni.navigateTo({
        url: '/pages/express/express'
      });
    },
    goToFood() {
      uni.navigateTo({
        url: '/pages/food/food'
      });
    },
    goToQueue() {
      uni.navigateTo({
        url: '/pages/queue/queue'
      });
    },
    goToShopping() {
      uni.navigateTo({
        url: '/pages/shopping/shopping'
      });
    },
    goToOrder() {
      uni.switchTab({
        url: '/pages/order/order'
      });
    },
    showCreateMenu() {
      uni.showActionSheet({
        itemList: ['取快递', '拿外卖', '帮排队', '帮买'],
        success: (res) => {
          switch (res.tapIndex) {
            case 0:
              this.goToExpress();
              break;
            case 1:
              this.goToFood();
              break;
            case 2:
              this.goToQueue();
              break;
            case 3:
              this.goToShopping();
              break;
          }
        }
      });
    },
    // 加载最新订单数据
    loadLatestOrder() {
      const orders = uni.getStorageSync('orders') || {
        inProgressOrders: [],
        completedOrders: [],
        canceledOrders: []
      };
      
      // 获取进行中的订单
      const inProgressOrders = orders.inProgressOrders || [];
      if (inProgressOrders.length > 0) {
        // 设置最新的订单（第一个元素，因为使用unshift添加）
        this.latestOrder = inProgressOrders[0];
      } else {
        this.latestOrder = null;
      }
    }
  }
};
</script>

<style scoped>
.home-container {
  background-color: transparent;
  min-height: 100vh;
  padding: 20rpx;
}

.hero-section {
  position: relative;
  overflow: hidden;
  border-radius: 20rpx;
  background: linear-gradient(to bottom right, rgba(108, 168, 175, 0.9), rgba(90, 152, 160, 0.9));
  padding: 80rpx;
  color: white;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
  margin-bottom: 32rpx;
}

/* Static Cherry Blossom Decorations */
.static-blossoms {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;
}

.static-blossom {
  position: absolute;
  font-size: 20rpx;
  color: rgba(255, 182, 193, 0.6);
  pointer-events: none;
  animation: float 10s ease-in-out infinite;
  transform-origin: center;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.6;
  }
  50% {
    transform: translateY(-20rpx) rotate(180deg);
    opacity: 0.9;
  }
}

.hero-content {
  position: relative;
  z-index: 10;
}

.hero-title {
  font-size: 48rpx;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 16rpx;
}

.hero-subtitle {
  font-size: 28rpx;
  opacity: 0.9;
  max-width: 400rpx;
  margin-bottom: 32rpx;
}

.hero-tag {
  display: inline-flex;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.2);
  padding: 12rpx 24rpx;
  border-radius: 50rpx;
  font-size: 24rpx;
  font-weight: 600;
}

.tag-icon {
  font-size: 20rpx;
  margin-right: 8rpx;
}

/* Service Section */
.service-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  margin-bottom: 32rpx;
}

.service-item {
  background-color: #BBD5C8;
  padding: 64rpx 32rpx;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 16rpx rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  transition: all 0.2s;
}

.service-item:active {
  transform: scale(0.95);
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.service-icon {
  width: 160rpx;
  height: 160rpx;
  border-radius: 30rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24rpx;
}

.service-icon.blue {
  background-color: #e6f7ff;
  color: #1890ff;
}

.service-icon.orange {
  background-color: #fff7e6;
  color: #fa8c16;
}

.service-icon.green {
  background-color: #f6ffed;
  color: #52c41a;
}

.service-icon.purple {
  background-color: #f9f0ff;
  color: #722ed1;
}

.service-icon .icon-text {
  font-size: 64rpx;
}

.service-title {
  font-size: 32rpx;
  font-weight: 700;
  margin-bottom: 8rpx;
  display: block;
}

.service-desc {
  font-size: 24rpx;
  color: #666666;
  display: block;
}

/* Order Section */
.order-section {
  margin-bottom: 32rpx;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.order-title {
  font-size: 32rpx;
  font-weight: 700;
}

.order-more {
  display: flex;
  align-items: center;
  font-size: 24rpx;
  color: #6CA8AF;
  font-weight: 600;
}

.order-more .icon-text {
  font-size: 24rpx;
  margin-left: 4rpx;
}

.order-card {
  background-color: #BBD5C8;
  padding: 40rpx;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 16rpx rgba(0, 0, 0, 0.05);
}

.order-info {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 48rpx;
}

.rider-info {
  display: flex;
  align-items: center;
  gap: 24rpx;
}

.rider-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  border: 2rpx solid rgba(108, 168, 175, 0.1);
}

.order-details {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.order-type {
  font-size: 28rpx;
  font-weight: 700;
  color: #191c1d;
}

.order-number {
  font-size: 20rpx;
  color: #999999;
}

.order-tag {
  background-color: #ffd9df;
  color: #6b3743;
  padding: 8rpx 16rpx;
  border-radius: 50rpx;
  font-size: 20rpx;
  font-weight: 700;
}

/* Progress Bar */
.progress-section {
  padding-top: 20rpx;
}

.progress-bar {
  position: relative;
  height: 8rpx;
  background-color: #e1e3e4;
  border-radius: 4rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.progress-fill {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 66%;
  background-color: #6CA8AF;
  border-radius: 4rpx;
}

.progress-node {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.progress-node.active .node-dot {
  background-color: #6CA8AF;
  box-shadow: 0 0 0 12rpx rgba(108, 168, 175, 0.1);
}

.progress-node.active .node-label {
  color: #6CA8AF;
  font-weight: 700;
}

.node-dot {
  width: 20rpx;
  height: 20rpx;
  border-radius: 50%;
  background-color: #e1e3e4;
  margin-bottom: 16rpx;
  position: relative;
  z-index: 10;
}

.progress-node.active:nth-child(3) .node-dot {
  border: 4rpx solid white;
}

.node-label {
  font-size: 20rpx;
  color: #999999;
}

/* FAB */
.fab {
  position: fixed;
  right: 40rpx;
  bottom: 120rpx;
  width: 112rpx;
  height: 112rpx;
  background-color: #004954;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 32rpx rgba(0, 73, 84, 0.2);
  transition: all 0.2s;
  border: none;
  outline: none;
  z-index: 100;
}

.fab:active {
  transform: scale(0.95);
}

.fab .icon-text {
  font-size: 48rpx;
  color: white;
}
</style>