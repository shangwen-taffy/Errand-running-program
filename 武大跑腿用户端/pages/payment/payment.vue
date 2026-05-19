<template>
  <view class="payment-container">
    <!-- 加载状态 -->
    <view v-if="!orderInfo" class="loading-container">
      <text class="loading-text">加载中...</text>
    </view>
    
    <!-- 支付页面内容 -->
    <template v-else>
      <view class="payment-header">
        <text class="payment-title">订单支付</text>
        <text class="payment-amount">¥{{ orderInfo.price.total }}</text>
      </view>
      
      <view class="order-info">
        <view class="order-item">
          <text class="order-label">订单编号</text>
          <text class="order-value">{{ orderInfo.orderNo }}</text>
        </view>
        <view class="order-item">
          <text class="order-label">订单类型</text>
          <text class="order-value">{{ orderInfo.type }}</text>
        </view>
        <view class="order-item">
          <text class="order-label">配送信息</text>
          <text class="order-value">{{ orderInfo.pickupLocation }} → {{ orderInfo.deliveryLocation }}</text>
        </view>
      </view>
      
      <view class="payment-methods">
        <text class="section-title">支付方式</text>
        <view class="payment-item" @click="selectPaymentMethod('wechat')">
          <view class="payment-icon">
            <text class="icon">💳</text>
          </view>
          <text class="payment-name">微信支付</text>
          <view class="radio" :class="{ active: selectedPayment === 'wechat' }"></view>
        </view>
      </view>
      
      <button class="pay-btn" @click="payOrder">立即支付</button>
    </template>
  </view>
</template>

<script>
export default {
  data() {
    return {
      orderId: '',
      orderPrice: 0,
      orderInfo: null,
      selectedPayment: 'wechat'
    };
  },
  onLoad(options) {
    if (options.orderId) {
      this.orderId = options.orderId;
      this.orderPrice = parseFloat(options.price) || 0;
      this.loadOrderDetail();
    }
  },
  methods: {
    loadOrderDetail() {
      // 从本地存储获取所有订单
      const orders = uni.getStorageSync('orders') || {
        inProgressOrders: [],
        completedOrders: [],
        canceledOrders: []
      };
      
      // 合并所有订单数组
      const allOrders = [...orders.inProgressOrders, ...orders.completedOrders, ...orders.canceledOrders];
      
      // 查找匹配的订单，处理ID类型不匹配问题
      const foundOrder = allOrders.find(order => String(order.id) === String(this.orderId));
      
      if (foundOrder) {
        // 转换订单数据格式，匹配详情页需要的字段
        // 获取订单详情信息，如果有details属性则使用其中的数据
        const orderDetails = foundOrder.details || {};
        
        // 获取取件地点和送达地点，优先使用details中的数据
        let pickupLocation = '未填写';
        let deliveryLocation = '未填写';
        
        // 根据订单类型处理不同的字段名
        if (foundOrder.type === '取快递' || foundOrder.type === '拿外卖') {
          pickupLocation = orderDetails.pickupLocation || foundOrder.pickupLocation || foundOrder.pickup || '未填写';
          deliveryLocation = orderDetails.deliveryLocation || foundOrder.deliveryLocation || foundOrder.delivery || '未填写';
        } else if (foundOrder.type === '帮买') {
          pickupLocation = orderDetails.location || '未填写';
          deliveryLocation = orderDetails.deliveryLocation || '未填写';
        } else if (foundOrder.type === '帮排队') {
          pickupLocation = orderDetails.location || '未填写';
          deliveryLocation = '无需送达';
        }
        
        this.orderInfo = {
          id: foundOrder.id,
          orderNo: foundOrder.orderNo || `ORD-${Date.now()}`,
          type: foundOrder.type || '未知类型',
          status: foundOrder.status || '未知状态',
          createTime: foundOrder.createTime || new Date().toLocaleString(),
          estimatedDeliveryTime: '未知',
          rider: {
            name: foundOrder.riderName || '张三',
            phone: foundOrder.riderPhone || '13800138000',
            avatar: foundOrder.riderAvatar || '/static/logo.png'
          },
          pickupLocation: pickupLocation,
          deliveryLocation: deliveryLocation,
          remarks: orderDetails.remarks || foundOrder.remarks || foundOrder.remark || '无',
          price: {
            goods: '未知',
            delivery: this.orderPrice || foundOrder.price || orderDetails.bid || 0,
            total: this.orderPrice || foundOrder.price || orderDetails.bid || 0
          }
        };
      } else {
        // 找不到订单，但如果有价格信息，也可以显示支付页面
        if (this.orderPrice > 0) {
          this.orderInfo = {
            id: this.orderId,
            orderNo: `ORD-${Date.now()}`,
            type: '未知类型',
            status: '待支付',
            createTime: new Date().toLocaleString(),
            estimatedDeliveryTime: '未知',
            rider: {
              name: '未知',
              phone: '未知',
              avatar: '/static/logo.png'
            },
            pickupLocation: '未知',
            deliveryLocation: '未知',
            remarks: '无',
            price: {
              goods: '未知',
              delivery: this.orderPrice,
              total: this.orderPrice
            }
          };
        } else {
          // 找不到订单且没有价格信息，显示错误信息并返回
          uni.showToast({
            title: '找不到该订单',
            icon: 'none'
          });
          setTimeout(() => {
            uni.navigateBack();
          }, 1500);
        }
      }
    },
    selectPaymentMethod(method) {
      this.selectedPayment = method;
    },
    payOrder() {
      // 模拟微信支付
      uni.showLoading({
        title: '正在发起支付...'
      });
      
      setTimeout(() => {
        uni.hideLoading();
        
        // 模拟支付成功
        uni.showToast({
          title: '支付成功',
          icon: 'success'
        });
        
        setTimeout(() => {
          // 更新订单状态为已完成
          this.updateOrderStatus();
        }, 1500);
      }, 2000);
    },
    updateOrderStatus() {
      // 调用云对象更新订单状态为已付款
      uni.showLoading({ title: '更新订单状态中...' });
      const orderCloud = uniCloud.importObject('order');
      orderCloud.updateOrderStatus(this.orderId, 'paid')
        .then((res) => {
          uni.hideLoading();
          if (res.errCode === 0) {
            uni.showToast({
              title: '订单已完成',
              icon: 'success'
            });
            
            setTimeout(() => {
              // 跳转到已完成订单列表
              uni.redirectTo({
                url: '/pages/order/order?tab=completed'
              });
            }, 1500);
          } else {
            uni.showToast({
              title: '更新订单状态失败',
              icon: 'none'
            });
          }
        })
        .catch((err) => {
          uni.hideLoading();
          console.error('更新订单状态失败:', err);
          uni.showToast({
            title: '网络错误，请稍后重试',
            icon: 'none'
          });
        });
    }
  }
};
</script>

<style scoped>
.payment-container {
  background-color: #f8fafb;
  min-height: 100vh;
  padding: 20rpx;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}

.loading-text {
  font-size: 32rpx;
  color: #666666;
  font-weight: 500;
}

.payment-header {
  background-color: #004954;
  color: #ffffff;
  border-radius: 20rpx;
  padding: 40rpx;
  text-align: center;
  margin-bottom: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.payment-title {
  font-size: 36rpx;
  font-weight: 600;
  margin-bottom: 20rpx;
  display: block;
}

.payment-amount {
  font-size: 48rpx;
  font-weight: 700;
}

.order-info {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.order-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.order-item:last-child {
  border-bottom: none;
}

.order-label {
  font-size: 28rpx;
  color: #666666;
}

.order-value {
  font-size: 28rpx;
  color: #191c1d;
  text-align: right;
  flex: 1;
  margin-left: 20rpx;
}

.payment-methods {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #191c1d;
  margin-bottom: 20rpx;
  display: block;
}

.payment-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.payment-item:last-child {
  border-bottom: none;
}

.payment-icon {
  width: 60rpx;
  height: 60rpx;
  background-color: #f0f0f0;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 20rpx;
}

.payment-icon .icon {
  font-size: 32rpx;
}

.payment-name {
  flex: 1;
  font-size: 32rpx;
  color: #191c1d;
}

.radio {
  width: 32rpx;
  height: 32rpx;
  border: 2rpx solid #ddd;
  border-radius: 50%;
  position: relative;
}

.radio.active {
  border-color: #004954;
}

.radio.active::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 20rpx;
  height: 20rpx;
  background-color: #004954;
  border-radius: 50%;
}

.pay-btn {
  background-color: #004954;
  color: #ffffff;
  font-size: 36rpx;
  font-weight: 600;
  height: 100rpx;
  border-radius: 20rpx;
  border: none;
  outline: none;
  transition: all 0.2s;
  margin-top: 20rpx;
}

.pay-btn:active {
  transform: scale(0.98);
  background-color: #006271;
}
</style>