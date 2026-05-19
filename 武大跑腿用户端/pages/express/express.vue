<template>
  <view class="express-container">
    <view class="form-section">
      <text class="section-title">取快递信息</text>
      <view class="form-item">
        <text class="form-label">快递单号</text>
        <input type="text" class="form-input" placeholder="请输入快递单号" v-model="expressInfo.trackingNumber" />
      </view>
      <view class="form-item">
        <text class="form-label">快递公司</text>
        <picker mode="selector" :range="expressCompanies" range-key="name" :value="selectedCompanyIndex" @change="onCompanyChange" class="form-picker">
          <view class="picker-text">{{ selectedCompanyIndex >= 0 ? expressCompanies[selectedCompanyIndex].name : '请选择快递公司' }}</view>
        </picker>
      </view>
      <view class="form-item">
        <text class="form-label">取件地点</text>
        <input type="text" class="form-input" placeholder="请输入取件地点" v-model="expressInfo.pickupLocation" />
      </view>
      <view class="form-item">
        <text class="form-label">送达地点</text>
        <input type="text" class="form-input" placeholder="请输入送达地点" v-model="expressInfo.deliveryLocation" />
      </view>
      <view class="form-item">
        <text class="form-label">预期出价</text>
        <input type="number" class="form-input" placeholder="请输入您愿意支付的金额" v-model="expressInfo.bid" />
      </view>
      <view class="form-item">
        <text class="form-label">备注信息</text>
        <textarea class="form-textarea" placeholder="请输入备注信息（可选）" v-model="expressInfo.remarks" rows="3"></textarea>
      </view>
      <button class="submit-btn" @click="submitOrder">提交订单</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      expressInfo: {
        trackingNumber: '',
        pickupLocation: '',
        deliveryLocation: '',
        remarks: '',
        bid: ''
      },
      expressCompanies: [
        { name: '顺丰速运' },
        { name: '中通快递' },
        { name: '圆通速递' },
        { name: '申通快递' },
        { name: '韵达速递' },
        { name: '百世快递' },
        { name: '京东物流' },
        { name: '中国邮政' }
      ],
      selectedCompanyIndex: -1
    };
  },
  methods: {
    onCompanyChange(e) {
      this.selectedCompanyIndex = e.detail.value;
    },
    // 保存订单到本地存储
    saveOrderToLocal(order) {
      const orders = uni.getStorageSync('orders') || {
        pendingOrders: [],
        inProgressOrders: [],
        completedOrders: [],
        canceledOrders: []
      };
      orders.pendingOrders.unshift(order);
      uni.setStorageSync('orders', orders);
    },
    submitOrder() {
      if (!this.expressInfo.trackingNumber || !this.expressInfo.pickupLocation || !this.expressInfo.deliveryLocation || this.selectedCompanyIndex < 0 || !this.expressInfo.bid) {
        uni.showToast({
          title: '请填写完整信息',
          icon: 'none'
        });
        return;
      }
      
      // 从本地存储获取用户信息
      const userInfo = uni.getStorageSync('userInfo') || { name: '未知用户', studentId: '未知学号' };
      
      // 准备订单数据
      const orderData = {
        type: 'express',
        userName: userInfo.name,
        studentId: userInfo.studentId,
        price: parseFloat(this.expressInfo.bid),
        expressInfo: {
          trackingNumber: this.expressInfo.trackingNumber,
          company: this.expressCompanies[this.selectedCompanyIndex].name,
          pickupLocation: this.expressInfo.pickupLocation,
          deliveryLocation: this.expressInfo.deliveryLocation
        },
        remarks: this.expressInfo.remarks
      };
      
      // 调用云对象添加订单
      uni.showLoading({ title: '提交订单中...' });
      
      // 生成订单对象用于本地存储
      const order = {
        id: Date.now(), // 使用时间戳作为订单ID
        type: '取快递',
        status: '待接单',
        orderNo: 'ORD-' + new Date().getTime(),
        desc: `${this.expressCompanies[this.selectedCompanyIndex].name} • ${this.expressInfo.pickupLocation}`,
        price: parseFloat(this.expressInfo.bid),
        details: this.expressInfo
      };
      
      // 尝试调用云对象
      try {
        const orderCloud = uniCloud.importObject('order');
        orderCloud.addOrder(orderData)
          .then((res) => {
            uni.hideLoading();
            if (res.errCode === 0) {
              // 保存订单到本地存储
              this.saveOrderToLocal(order);
              
              uni.showToast({
                title: '订单提交成功',
                icon: 'success'
              });
              setTimeout(() => {
                uni.switchTab({
                  url: '/pages/order/order'
                });
              }, 1500);
            } else {
              // 云函数返回错误，使用本地存储
              this.saveOrderToLocal(order);
              uni.showToast({
                title: '订单已保存到本地',
                icon: 'success'
              });
              setTimeout(() => {
                uni.switchTab({
                  url: '/pages/order/order'
                });
              }, 1500);
            }
          })
          .catch((err) => {
            uni.hideLoading();
            console.error('调用云对象失败:', err);
            // 云函数调用失败，使用本地存储
            this.saveOrderToLocal(order);
            uni.showToast({
              title: '订单已保存到本地',
              icon: 'success'
            });
            setTimeout(() => {
              uni.switchTab({
                url: '/pages/order/order'
              });
            }, 1500);
          });
      } catch (error) {
        uni.hideLoading();
        console.error('初始化云对象失败:', error);
        // 云对象初始化失败，使用本地存储
        this.saveOrderToLocal(order);
        uni.showToast({
          title: '订单已保存到本地',
          icon: 'success'
        });
        setTimeout(() => {
          uni.switchTab({
            url: '/pages/order/order'
          });
        }, 1500);
      }
    }
  }
};
</script>

<style scoped>
.express-container {
  background-color: #f8fafb;
  min-height: 100vh;
  padding: 20rpx;
}

.form-section {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #191c1d;
  margin-bottom: 30rpx;
  display: block;
}

.form-item {
  margin-bottom: 30rpx;
}

.form-label {
  font-size: 32rpx;
  font-weight: 500;
  color: #191c1d;
  margin-bottom: 12rpx;
  display: block;
}

.form-input {
  width: 100%;
  height: 80rpx;
  background-color: #f5f5f5;
  border-radius: 16rpx;
  padding: 0 20rpx;
  font-size: 28rpx;
  color: #333333;
  border: none;
  outline: none;
}

.form-picker {
  width: 100%;
  height: 80rpx;
  background-color: #f5f5f5;
  border-radius: 16rpx;
  padding: 0 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
}

.picker-text {
  font-size: 28rpx;
  color: #666666;
}

.form-textarea {
  width: 100%;
  background-color: #f5f5f5;
  border-radius: 16rpx;
  padding: 20rpx;
  font-size: 28rpx;
  color: #333333;
  border: none;
  outline: none;
  min-height: 120rpx;
  box-sizing: border-box;
}

.submit-btn {
  width: 100%;
  height: 90rpx;
  background-color: #004954;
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
  background-color: #006271;
}
</style>