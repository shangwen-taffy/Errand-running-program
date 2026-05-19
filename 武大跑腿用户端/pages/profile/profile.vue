<template>
  <view class="profile-container">
    <view class="profile-header">
      <text class="header-title">个人信息</text>
    </view>
    
    <view class="profile-content">
      <!-- 头像修改 -->
      <view class="profile-item">
        <text class="item-label">头像</text>
        <view class="avatar-section">
          <view class="avatar-container" @click="chooseImage">
            <image v-if="userInfo.avatar" :src="userInfo.avatar" class="user-avatar"></image>
            <text v-else class="avatar-placeholder">👤</text>
          </view>
          <text class="avatar-tip">点击更换头像</text>
        </view>
      </view>
      
      <!-- 昵称修改 -->
      <view class="profile-item">
        <text class="item-label">昵称</text>
        <view class="nickname-section">
          <input 
            v-model="userInfo.nickname" 
            class="nickname-input" 
            placeholder="请输入昵称"
            @blur="saveNickname"
          />
        </view>
      </view>
      
      <!-- 学号信息（只读） -->
      <view class="profile-item">
        <text class="item-label">学号</text>
        <text class="user-id">{{ userInfo.studentId }}</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      userInfo: {
        nickname: '张三',
        avatar: '',
        studentId: '20210001'
      }
    };
  },
  onLoad() {
    // 从本地存储加载用户信息
    this.loadUserInfo();
  },
  methods: {
    // 加载用户信息
    loadUserInfo() {
      const savedUserInfo = uni.getStorageSync('userInfo');
      if (savedUserInfo) {
        this.userInfo = { ...this.userInfo, ...savedUserInfo };
      }
    },
    
    // 选择头像
    chooseImage() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album'],
        success: (res) => {
          const tempFilePaths = res.tempFilePaths;
          this.userInfo.avatar = tempFilePaths[0];
          // 保存到本地存储
          this.saveUserInfo();
          uni.showToast({
            title: '头像更新成功',
            icon: 'success'
          });
        },
        fail: (err) => {
          console.log('选择头像失败', err);
        }
      });
    },
    
    // 保存昵称
    saveNickname() {
      if (!this.userInfo.nickname.trim()) {
        uni.showToast({
          title: '昵称不能为空',
          icon: 'none'
        });
        return;
      }
      this.saveUserInfo();
      uni.showToast({
        title: '昵称更新成功',
        icon: 'success'
      });
    },
    
    // 保存用户信息到本地存储
    saveUserInfo() {
      uni.setStorageSync('userInfo', this.userInfo);
    }
  }
};
</script>

<style scoped>
.profile-container {
  background-color: #f8fafb;
  min-height: 100vh;
}

.profile-header {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 32rpx 0;
  background-color: #ffffff;
  border-bottom: 1rpx solid #f0f0f0;
}

.header-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #191c1d;
}

.profile-content {
  margin-top: 20rpx;
  background-color: #ffffff;
}

.profile-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32rpx 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.profile-item:last-child {
  border-bottom: none;
}

.item-label {
  font-size: 32rpx;
  color: #666666;
  margin-bottom: 16rpx;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.avatar-container {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  background-color: #f0f0f0;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.user-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.avatar-placeholder {
  font-size: 80rpx;
}

.avatar-tip {
  font-size: 24rpx;
  color: #999999;
  margin-top: 16rpx;
}

.nickname-section {
  width: 100%;
  display: flex;
  justify-content: center;
}

.nickname-input {
  font-size: 32rpx;
  color: #191c1d;
  text-align: center;
  padding: 8rpx 0;
  width: 100%;
  max-width: 400rpx;
}

.user-id {
  font-size: 32rpx;
  color: #191c1d;
  text-align: center;
  width: 100%;
}
</style>