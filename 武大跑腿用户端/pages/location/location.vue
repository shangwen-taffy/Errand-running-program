<template>
  <view class="location-container">
    <view class="section-header">
      <text class="section-title">位置管理</text>
      <button class="add-btn" @click="addLocation">添加位置</button>
    </view>
    
    <view class="location-list" v-if="locations.length > 0">
      <view class="location-item" v-for="(location, index) in locations" :key="index">
        <view class="location-info">
          <text class="location-name">{{ location.name }}</text>
          <text class="location-address">{{ location.address }}</text>
        </view>
        <view class="location-actions">
          <button class="action-btn" @click="editLocation(index)">编辑</button>
          <button class="action-btn" @click="deleteLocation(index)">删除</button>
        </view>
      </view>
    </view>
    
    <view class="empty-section" v-else>
      <text class="empty-icon">📍</text>
      <text class="empty-title">暂无保存的位置</text>
      <text class="empty-desc">点击右上角添加位置</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      locations: []
    };
  },
  onShow() {
    // 从本地存储获取位置列表
    this.loadLocations();
  },
  methods: {
    // 加载位置列表
    loadLocations() {
      const locations = uni.getStorageSync('locations') || [];
      this.locations = locations;
    },
    
    addLocation() {
      // 跳转到新增地址页面
      uni.navigateTo({
        url: '/pages/add-address/add-address'
      });
    },
    
    editLocation(index) {
      uni.showToast({
        title: '编辑位置功能开发中',
        icon: 'none'
      });
    },
    
    deleteLocation(index) {
      uni.showModal({
        title: '删除位置',
        content: '确定要删除该位置吗？',
        success: (res) => {
          if (res.confirm) {
            this.locations.splice(index, 1);
            // 保存到本地存储
            uni.setStorageSync('locations', this.locations);
            uni.showToast({
              title: '删除成功',
              icon: 'success'
            });
          }
        }
      });
    }
  }
};
</script>

<style scoped>
.location-container {
  background-color: #f8fafb;
  min-height: 100vh;
  padding: 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;
}

.section-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #191c1d;
}

.add-btn {
  background-color: #004954;
  color: #ffffff;
  font-size: 28rpx;
  font-weight: 600;
  padding: 12rpx 24rpx;
  border-radius: 16rpx;
  border: none;
  outline: none;
  transition: all 0.2s;
}

.add-btn:active {
  transform: scale(0.98);
  background-color: #006271;
}

.location-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.location-item {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 2rpx 16rpx rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.location-info {
  flex: 1;
}

.location-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #191c1d;
  margin-bottom: 8rpx;
  display: block;
}

.location-address {
  font-size: 28rpx;
  color: #666666;
}

.location-actions {
  display: flex;
  gap: 16rpx;
}

.action-btn {
  background-color: #f5f5f5;
  color: #666666;
  font-size: 24rpx;
  padding: 8rpx 16rpx;
  border-radius: 12rpx;
  border: none;
  outline: none;
  transition: all 0.2s;
}

.action-btn:active {
  transform: scale(0.95);
  background-color: #e0e0e0;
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