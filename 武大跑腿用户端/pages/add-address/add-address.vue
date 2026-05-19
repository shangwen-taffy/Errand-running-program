<template>
  <view class="add-address-container">
    <view class="page-header">
      <text class="header-title">新增收货地址</text>
    </view>
    
    <view class="address-form">
      <!-- 选择收货地址 -->
      <view class="form-section">
        <view class="location-select" @click="showLocationOptions">
          <text v-if="addressInfo.location" class="location-text">{{ addressInfo.location }}</text>
          <text v-else class="location-placeholder">选择收货地址</text>
          <text class="arrow-icon">></text>
        </view>
      </view>
      
      <!-- 详细地址 -->
      <view class="form-section">
        <text class="form-label">门牌号 详细地址，例1层101室1</text>
        <input 
          class="form-input" 
          placeholder="请输入详细地址" 
          v-model="addressInfo.detail" 
          maxlength="50"
        />
      </view>
      
      <!-- 标签选择 -->
      <view class="form-section">
        <text class="form-label">标签</text>
        <view class="tag-group">
          <view 
            v-for="tag in tagList" 
            :key="tag.value"
            class="tag-item"
            :class="{ active: addressInfo.tag === tag.value }"
            @click="selectTag(tag.value)"
          >
            {{ tag.label }}
          </view>
        </view>
      </view>
      
      <!-- 联系人信息 -->
      <view class="form-section">
        <text class="form-label">联系人</text>
        <view class="contact-info">
          <input 
            class="contact-input" 
            placeholder="请填写收货人的姓名" 
            v-model="addressInfo.contactName" 
            maxlength="10"
          />
          <view class="gender-select">
            <label class="radio-label">
              <radio value="male" :checked="addressInfo.gender === 'male'" @change="onGenderChange" />先生
            </label>
            <label class="radio-label">
              <radio value="female" :checked="addressInfo.gender === 'female'" @change="onGenderChange" />女士
            </label>
          </view>
        </view>
      </view>
      
      <!-- 手机号 -->
      <view class="form-section">
        <text class="form-label">手机号</text>
        <input 
          class="form-input" 
          placeholder="请填写收货人手机号码" 
          v-model="addressInfo.phone" 
          type="number"
          maxlength="11"
        />
      </view>
      
      <!-- 保存按钮 -->
      <button class="save-btn" @click="saveAddress">保存地址</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      addressInfo: {
        location: '',
        detail: '',
        tag: 'home',
        contactName: '',
        gender: 'male',
        phone: ''
      },
      tagList: [
        { label: '家', value: 'home' },
        { label: '公司', value: 'company' },
        { label: '学校', value: 'school' }
      ]
    };
  },
  methods: {
    // 显示位置选择选项
    showLocationOptions() {
      uni.showActionSheet({
        itemList: ['获取当前位置', '选择地图位置'],
        success: (res) => {
          console.log('选择了:', res.tapIndex);
          if (res.tapIndex === 0) {
            // 点击获取当前位置，不跳转地图，直接获取位置并填充
            uni.getLocation({
              type: 'gcj02',
              geocode: true, // 尝试获取详细地址
              success: (res) => {
                console.log('获取当前位置成功:', res);
                let locationText = '';
                
                // 检查是否返回了详细地址
                if (res.address) {
                  // 优先使用API返回的详细地址
                  locationText = res.address.province + res.address.city + res.address.district + res.address.street + res.address.streetNum;
                } else if (res.latitude && res.longitude) {
                  // 模拟详细地址，实际开发中可以配置腾讯地图API进行逆地理编码
                  locationText = '湖北省武汉市武昌区武汉大学文理学部梅园';
                } else {
                  locationText = '未知位置';
                }
                
                // 直接填充到输入框
                this.addressInfo.location = locationText;
                uni.showToast({
                  title: '位置获取成功',
                  icon: 'success'
                });
              },
              fail: (err) => {
                console.log('获取位置失败:', err);
                uni.showToast({
                  title: '获取位置失败，请检查权限',
                  icon: 'none'
                });
              }
            });
          } else if (res.tapIndex === 1) {
            // 直接调用选择地图位置API
            uni.chooseLocation({
              success: (res) => {
                console.log('选择地图位置成功:', res);
                this.addressInfo.location = res.address;
                uni.showToast({
                  title: '位置选择成功',
                  icon: 'success'
                });
              },
              fail: (err) => {
                console.log('选择地图位置失败:', err);
                uni.showToast({
                  title: '选择位置失败，请检查权限',
                  icon: 'none'
                });
              }
            });
          }
        },
        fail: (err) => {
          console.log('选择位置选项失败:', err);
          uni.showToast({
            title: '操作失败',
            icon: 'none'
          });
        }
      });
    },
    
    // 选择标签
    selectTag(tag) {
      this.addressInfo.tag = tag;
    },
    
    // 性别选择变化
    onGenderChange(e) {
      this.addressInfo.gender = e.detail.value;
    },
    
    // 保存地址
    saveAddress() {
      // 表单验证
      if (!this.addressInfo.location) {
        uni.showToast({
          title: '请选择收货地址',
          icon: 'none'
        });
        return;
      }
      
      if (!this.addressInfo.detail) {
        uni.showToast({
          title: '请输入详细地址',
          icon: 'none'
        });
        return;
      }
      
      if (!this.addressInfo.contactName) {
        uni.showToast({
          title: '请输入联系人姓名',
          icon: 'none'
        });
        return;
      }
      
      if (!/^1[3-9]\d{9}$/.test(this.addressInfo.phone)) {
        uni.showToast({
          title: '请输入正确的手机号',
          icon: 'none'
        });
        return;
      }
      
      // 保存到本地存储
      const locations = uni.getStorageSync('locations') || [];
      const newLocation = {
        id: Date.now(),
        name: this.addressInfo.contactName,
        location: this.addressInfo.location,
        detail: this.addressInfo.detail,
        tag: this.addressInfo.tag,
        gender: this.addressInfo.gender,
        phone: this.addressInfo.phone,
        fullAddress: `${this.addressInfo.location} ${this.addressInfo.detail}`
      };
      
      locations.push(newLocation);
      uni.setStorageSync('locations', locations);
      
      uni.showToast({
        title: '地址保存成功',
        icon: 'success'
      });
      
      // 返回上一页
      setTimeout(() => {
        uni.navigateBack();
      }, 1500);
    }
  }
};
</script>

<style scoped>
.add-address-container {
  background-color: #f8fafb;
  min-height: 100vh;
}

.page-header {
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

.address-form {
  padding: 20rpx;
  background-color: #ffffff;
}

.form-section {
  margin-bottom: 32rpx;
}

/* 位置选择 */
.location-select {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28rpx 32rpx;
  background-color: #f5f5f5;
  border-radius: 16rpx;
  border: 1rpx solid #e0e0e0;
}

.location-text {
  font-size: 32rpx;
  color: #191c1d;
  flex: 1;
}

.location-placeholder {
  font-size: 32rpx;
  color: #999999;
  flex: 1;
}

.arrow-icon {
  font-size: 32rpx;
  color: #666666;
  margin-left: 20rpx;
}

/* 表单标签 */
.form-label {
  font-size: 28rpx;
  color: #666666;
  margin-bottom: 16rpx;
  display: block;
}

/* 表单输入框 */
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

/* 标签选择 */
.tag-group {
  display: flex;
  gap: 20rpx;
  flex-wrap: wrap;
}

.tag-item {
  padding: 16rpx 32rpx;
  border-radius: 24rpx;
  font-size: 28rpx;
  color: #666666;
  background-color: #f5f5f5;
  border: 1rpx solid #e0e0e0;
  transition: all 0.2s;
}

.tag-item.active {
  background-color: #004954;
  color: #ffffff;
  border-color: #004954;
}

/* 联系人信息 */
.contact-info {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.contact-input {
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

.gender-select {
  display: flex;
  gap: 40rpx;
  padding: 16rpx 0;
}

.radio-label {
  display: flex;
  align-items: center;
  font-size: 28rpx;
  color: #666666;
}

/* 保存按钮 */
.save-btn {
  width: 100%;
  height: 96rpx;
  background-color: #ffc800;
  color: #191c1d;
  font-size: 32rpx;
  font-weight: 600;
  border-radius: 16rpx;
  border: none;
  outline: none;
  margin-top: 20rpx;
  transition: all 0.2s;
}

.save-btn:active {
  transform: scale(0.98);
  background-color: #ffb400;
}
</style>