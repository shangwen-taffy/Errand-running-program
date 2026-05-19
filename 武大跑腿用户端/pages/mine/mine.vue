<template>
  <view class="mine-container">
    <!-- Wuhan University Decorations -->
    <view class="wu-badge">武大校园服务</view>
    <text class="bg-blossom bg-blossom-1">🌸</text>
    <text class="bg-blossom bg-blossom-2">🌸</text>
    
    <!-- User Info Section -->
    <view class="user-info-section" @click="handleLogin">
      <view class="user-avatar">
        <image v-if="isLoggedIn && userInfo.avatar" :src="userInfo.avatar" class="avatar-img"></image>
        <text v-else class="avatar-placeholder">👤</text>
      </view>
      <view class="user-info">
        <text class="user-name">{{ isLoggedIn ? userInfo.nickname : '点击登录' }}</text>
        <text class="user-id">{{ isLoggedIn ? `学号：${userInfo.studentId}` : '微信登录/手机验证码登录' }}</text>
      </view>
      <view class="user-arrow">
        <text class="arrow-icon">→</text>
      </view>
    </view>

    <!-- Order Stats Section -->
    <view class="order-stats-section">
      <view class="stats-grid">
        <view class="stat-item" @click="goToPage('/pages/pending-payment/pending-payment')">
          <text class="stat-number">{{ pendingCount }}</text>
          <text class="stat-label">待支付</text>
        </view>
        <view class="stat-item" @click="goToPage('/pages/in-progress/in-progress')">
          <text class="stat-number">{{ inProgressCount }}</text>
          <text class="stat-label">进行中</text>
        </view>
        <view class="stat-item" @click="goToPage('/pages/to-evaluate/to-evaluate')">
          <text class="stat-number">{{ toEvaluateCount }}</text>
          <text class="stat-label">待评价</text>
        </view>
        <view class="stat-item" @click="goToPage('/pages/refund/refund')">
          <text class="stat-number">{{ refundCount }}</text>
          <text class="stat-label">退款</text>
        </view>
      </view>
    </view>

    <!-- Function Menu Section -->
    <view class="function-menu-section">
      <view class="menu-group">
        <view class="menu-item" @click="goToPage('/pages/identity-auth/identity-auth')">
          <text class="menu-icon">📋</text>
          <text class="menu-text">身份认证</text>
          <text class="menu-arrow">→</text>
        </view>
        <view class="menu-item" @click="goToPage('/pages/location/location')">
          <text class="menu-icon">📍</text>
          <text class="menu-text">位置管理</text>
          <text class="menu-arrow">→</text>
        </view>
      </view>

      <view class="menu-group">
        <view class="menu-item" @click="goToPage('/pages/service-center/service-center')">
          <text class="menu-icon">💬</text>
          <text class="menu-text">客服中心</text>
          <text class="menu-arrow">→</text>
        </view>
        <view class="menu-item" @click="goToPage('/pages/settings/settings')">
          <text class="menu-icon">⚙️</text>
          <text class="menu-text">设置</text>
          <text class="menu-arrow">→</text>
        </view>
      </view>
    </view>
    
    <!-- Wuhan University Building Decoration -->
    <view class="wu-building-decoration">
      <svg width="100%" height="400" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet">
        <!-- Background -->
        <rect width="800" height="600" fill="#D5EBE1" />
        
        <!-- Background Mountains -->
        <ellipse cx="150" cy="450" rx="100" ry="60" fill="#90EE90" opacity="0.7" />
        <ellipse cx="650" cy="450" rx="120" ry="70" fill="#90EE90" opacity="0.7" />
        
        <!-- Ground -->
        <rect x="0" y="520" width="800" height="80" fill="#7CFC00" />
        
        <!-- Building Platform -->
        <rect x="200" y="480" width="400" height="40" fill="#D2B48C" />
        
        <!-- Main Building -->
        <rect x="250" y="320" width="300" height="160" fill="#F5DEB3" stroke="#D2B48C" stroke-width="2" />
        
        <!-- Central Dome -->
        <ellipse cx="400" cy="300" rx="50" ry="40" fill="#F5DEB3" stroke="#D2B48C" stroke-width="2" />
        <rect x="395" y="270" width="10" height="30" fill="#8B4513" />
        <circle cx="400" cy="265" r="8" fill="#FFD700" />
        
        <!-- Side Domes -->
        <ellipse cx="300" cy="340" rx="35" ry="30" fill="#F5DEB3" stroke="#D2B48C" stroke-width="2" />
        <ellipse cx="500" cy="340" rx="35" ry="30" fill="#F5DEB3" stroke="#D2B48C" stroke-width="2" />
        
        <!-- Roof -->
        <path d="M250,320 L400,280 L550,320 Z" fill="#8B0000" />
        <rect x="270" y="280" width="260" height="40" fill="#8B0000" />
        
        <!-- Windows -->
        <g fill="#87CEFA" stroke="#4682B4" stroke-width="1">
          <!-- Top Row -->
          <rect x="280" y="340" width="30" height="30" rx="3" />
          <rect x="320" y="340" width="30" height="30" rx="3" />
          <rect x="360" y="340" width="30" height="30" rx="3" />
          <rect x="400" y="340" width="30" height="30" rx="3" />
          <rect x="440" y="340" width="30" height="30" rx="3" />
          <rect x="480" y="340" width="30" height="30" rx="3" />
          <rect x="520" y="340" width="30" height="30" rx="3" />
          
          <!-- Bottom Row -->
          <rect x="280" y="380" width="30" height="30" rx="3" />
          <rect x="320" y="380" width="30" height="30" rx="3" />
          <rect x="440" y="380" width="30" height="30" rx="3" />
          <rect x="480" y="380" width="30" height="30" rx="3" />
          <rect x="520" y="380" width="30" height="30" rx="3" />
        </g>
        
        <!-- Door -->
        <rect x="380" y="420" width="40" height="60" fill="#8B4513" rx="3" />
        <circle cx="410" y="450" r="3" fill="#FFFF00" />
        
        <!-- Door Steps -->
        <rect x="370" y="480" width="60" height="5" fill="#D2B48C" />
        <rect x="365" y="485" width="70" height="5" fill="#D2B48C" />
        <rect x="360" y="490" width="80" height="5" fill="#D2B48C" />
        
        <!-- Flag Pole -->
        <line x1="400" y1="265" x2="400" y2="220" stroke="#000000" stroke-width="3" />
        <polygon points="400,220 440,240 400,260" fill="#FF0000" stroke="#000000" stroke-width="1" />
        
        <!-- Cherry Blossom Trees -->
        <g>
          <!-- Left Tree -->
          <circle cx="200" cy="450" r="60" fill="#FFB6C1" />
          <circle cx="180" cy="420" r="40" fill="#FFC0CB" />
          <circle cx="220" cy="420" r="45" fill="#FFC0CB" />
          <circle cx="170" cy="450" r="35" fill="#FFC0CB" />
          <circle cx="230" cy="450" r="38" fill="#FFC0CB" />
          <rect x="195" y="450" width="10" height="80" fill="#8B4513" />
          
          <!-- Right Tree -->
          <circle cx="600" cy="450" r="65" fill="#FFB6C1" />
          <circle cx="580" cy="420" r="45" fill="#FFC0CB" />
          <circle cx="620" cy="420" r="50" fill="#FFC0CB" />
          <circle cx="570" cy="450" r="40" fill="#FFC0CB" />
          <circle cx="630" cy="450" r="42" fill="#FFC0CB" />
          <rect x="595" y="450" width="10" height="80" fill="#8B4513" />
        </g>
        
        <!-- Clouds -->
        <circle cx="120" cy="150" r="25" fill="#FFFFFF" opacity="0.8" />
        <circle cx="140" cy="140" r="30" fill="#FFFFFF" opacity="0.8" />
        <circle cx="160" cy="150" r="25" fill="#FFFFFF" opacity="0.8" />
        
        <circle cx="680" cy="130" r="30" fill="#FFFFFF" opacity="0.8" />
        <circle cx="700" cy="120" r="35" fill="#FFFFFF" opacity="0.8" />
        <circle cx="720" cy="130" r="30" fill="#FFFFFF" opacity="0.8" />
        
        <!-- Birds -->
        <path d="M750,180 Q760,170 770,180 M770,180 Q780,170 790,180" stroke="#000000" stroke-width="2" fill="none" />
      </svg>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      isLoggedIn: false,
      pendingCount: 0,
      inProgressCount: 1,
      toEvaluateCount: 0,
      refundCount: 0,
      userInfo: {
        nickname: '张三',
        studentId: '20210001'
      }
    };
  },
  onShow() {
    // 检查登录状态
    this.checkLoginStatus();
  },
  methods: {
    handleLogin() {
      if (!this.isLoggedIn) {
        // 跳转到登录页面
        uni.navigateTo({
          url: '/pages/login/login'
        });
      } else {
        // 跳转到个人信息页面
        uni.navigateTo({
          url: '/pages/profile/profile'
        });
      }
    },
    // 检查登录状态
    checkLoginStatus() {
      const isLoggedIn = uni.getStorageSync('isLoggedIn');
      this.isLoggedIn = isLoggedIn || false;
      
      // 从本地存储获取用户信息
      const savedUserInfo = uni.getStorageSync('userInfo');
      if (savedUserInfo) {
        this.userInfo = { ...this.userInfo, ...savedUserInfo };
      }
    },
    goToPage(url) {
      if (!this.isLoggedIn) {
        uni.showToast({
          title: '请先登录',
          icon: 'none'
        });
        return;
      }
      uni.navigateTo({
        url: url
      });
    }
  }
};
</script>

<style scoped>
.mine-container {
  background-color: transparent;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

/* Wuhan University Logo Badge */
.wu-badge {
  position: absolute;
  top: 20rpx;
  right: 20rpx;
  background-color: rgba(108, 168, 175, 0.1);
  border: 2rpx solid rgba(108, 168, 175, 0.3);
  border-radius: 16rpx;
  padding: 8rpx 16rpx;
  font-size: 24rpx;
  color: #6CA8AF;
  pointer-events: none;
  z-index: 10;
  font-weight: 600;
}

/* Cherry Blossom Background Elements */
.bg-blossom {
  position: absolute;
  opacity: 0.1;
  font-size: 150rpx;
  pointer-events: none;
  z-index: 1;
  animation: gentle-sway 15s ease-in-out infinite;
}

@keyframes gentle-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(10deg);
  }
}

.bg-blossom-1 {
  top: 20%;
  left: -20rpx;
  transform: rotate(15deg);
}

.bg-blossom-2 {
  bottom: 10%;
  right: -30rpx;
  transform: rotate(-10deg);
  font-size: 150rpx;
}

.user-info-section {
  display: flex;
  align-items: center;
  background-color: #BBD5C8;
  padding: 40rpx 30rpx 40rpx 60rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  justify-content: flex-start;
}

.user-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background-color: #f0f0f0;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 40rpx;
  overflow: hidden;
  margin-left: 20rpx;
}

.avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.avatar-placeholder {
  font-size: 60rpx;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 36rpx;
  font-weight: 600;
  color: #191c1d;
  margin-bottom: 8rpx;
  display: block;
}

.user-id {
  font-size: 28rpx;
  color: #666666;
}

.user-arrow {
  display: flex;
  align-items: center;
}

.arrow-icon {
  font-size: 32rpx;
  color: #999999;
}

.order-stats-section {
  background-color: #BBD5C8;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  border-radius: 20rpx;
  margin: 0 20rpx 20rpx 20rpx;
}

.stats-grid {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 0;
}

.stat-number {
  font-size: 36rpx;
  font-weight: 600;
  color: #6CA8AF;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 28rpx;
  color: #666666;
}

.function-menu-section {
  background-color: #BBD5C8;
  border-radius: 20rpx;
  margin: 0 20rpx 20rpx 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.menu-group {
  border-bottom: 1rpx solid #D5EBE1;
}

.menu-group:last-child {
  border-bottom: none;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 32rpx 30rpx;
  transition: background-color 0.2s;
}

.menu-item:active {
  background-color: #D5EBE1;
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 30rpx;
}

.menu-text {
  flex: 1;
  font-size: 32rpx;
  color: #191c1d;
}

.menu-arrow {
  font-size: 32rpx;
  color: #999999;
}

/* Wuhan University Building Decoration */
.wu-building-decoration {
  position: relative;
  width: 100%;
  opacity: 0.9;
  margin-top: 30rpx;
  z-index: 1;
  padding: 0 20rpx 20rpx 20rpx;
  box-sizing: border-box;
  display: block;
  height: auto;
  overflow: visible;
}

.wu-building-decoration svg {
  display: block;
  width: 100%;
  height: 400rpx;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
  background-color: #D5EBE1;
}
</style>