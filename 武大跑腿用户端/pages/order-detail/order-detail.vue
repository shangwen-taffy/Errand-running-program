<template>
  <view class="order-detail-container">
    <!-- 加载状态 -->
    <view v-if="!orderInfo" class="loading-container">
      <text class="loading-text">加载中...</text>
    </view>
    
    <!-- 订单详情内容 -->
    <template v-else>
      <!-- 地图 -->
      <view class="map-section">
        <image class="map-image" src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Map%20showing%20delivery%20route%20with%20pickup%20and%20delivery%20locations%20marked&image_size=landscape_16_9" mode="aspectFill"></image>
        <view class="map-markers">
          <view class="marker pickup">
            <text class="marker-text">取货点</text>
          </view>
          <view class="marker delivery">
            <text class="marker-text">送达点</text>
          </view>
        </view>
        <view class="map-status">
          <text class="status-text">{{ currentStatusText }}</text>
          <text class="status-desc">{{ currentStatusDesc }}</text>
        </view>
      </view>

      <!-- 订单状态 -->
      <view class="status-timeline">
        <text class="timeline-title">订单状态</text>
        <view class="timeline-item" :class="{ active: orderInfo.status === 'pending' || orderInfo.status === 'accepted' || orderInfo.status === 'delivered' || orderInfo.status === 'completed' || orderInfo.status === 'paid' || orderInfo.status === 'cancelled' }">
          <view class="timeline-dot"></view>
          <view class="timeline-content">
            <text class="timeline-text">订单已发布</text>
            <text class="timeline-time">{{ orderInfo.createTime }}</text>
          </view>
        </view>
        <view class="timeline-item" :class="{ active: orderInfo.status === 'accepted' || orderInfo.status === 'delivered' || orderInfo.status === 'completed' || orderInfo.status === 'paid' || orderInfo.status === 'cancelled' }">
          <view class="timeline-dot"></view>
          <view class="timeline-content">
            <text class="timeline-text">骑手已接单</text>
            <text class="timeline-time">{{ orderInfo.updatedAt || orderInfo.createTime }}</text>
          </view>
        </view>
        <view class="timeline-item" :class="{ active: orderInfo.status === 'delivered' || orderInfo.status === 'completed' || orderInfo.status === 'paid' || orderInfo.status === 'cancelled' }">
          <view class="timeline-dot"></view>
          <view class="timeline-content">
            <text class="timeline-text">骑手已送达</text>
            <text class="timeline-time">{{ orderInfo.updatedAt || orderInfo.createTime }}</text>
          </view>
        </view>
        <view class="timeline-item" :class="{ active: orderInfo.status === 'completed' || orderInfo.status === 'paid' || orderInfo.status === 'cancelled' }">
          <view class="timeline-dot"></view>
          <view class="timeline-content">
            <text class="timeline-text">用户已收货</text>
            <text class="timeline-time">{{ orderInfo.updatedAt || orderInfo.createTime }}</text>
          </view>
        </view>
        <view class="timeline-item" :class="{ active: orderInfo.status === 'paid' }">
          <view class="timeline-dot"></view>
          <view class="timeline-content">
            <text class="timeline-text">用户已付款</text>
            <text class="timeline-time">{{ orderInfo.updatedAt || orderInfo.createTime }}</text>
          </view>
        </view>
      </view>

      <!-- 订单信息 -->
      <view class="info-section">
        <text class="section-title">订单信息</text>
        <view class="info-item">
          <text class="info-label">订单编号</text>
          <text class="info-value">{{ orderInfo.orderNo }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">订单类型</text>
          <text class="info-value">{{ orderInfo.type }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">订单金额</text>
          <text class="info-value price">¥{{ orderInfo.price.total }}</text>
        </view>
      </view>

      <!-- 配送信息 -->
      <view class="delivery-section">
        <text class="section-title">配送信息</text>
        <view class="delivery-item">
          <text class="delivery-label">取件地点</text>
          <text class="delivery-value">{{ orderInfo.pickupLocation }}</text>
        </view>
        <view class="delivery-item">
          <text class="delivery-label">送达地点</text>
          <text class="delivery-value">{{ orderInfo.deliveryLocation }}</text>
        </view>
        <view class="delivery-item">
          <text class="delivery-label">备注信息</text>
          <text class="delivery-value">{{ orderInfo.remarks || '无' }}</text>
        </view>
      </view>

      <!-- 骑手信息 -->
      <view class="rider-section" v-if="orderInfo.status === 'accepted' || orderInfo.status === 'completed'">
        <text class="section-title">骑手信息</text>
        <view class="rider-info">
          <image class="rider-avatar" :src="orderInfo.rider.avatar" mode="aspectFill"></image>
          <view class="rider-details">
            <text class="rider-name">{{ orderInfo.rider.name }}</text>
            <text class="rider-phone">{{ orderInfo.rider.phone }}</text>
          </view>
          <button class="contact-btn" @click="contactRider">联系骑手</button>
        </view>
      </view>

      <!-- Action Buttons -->
      <view class="action-section" v-if="orderInfo.status === 'accepted' || orderInfo.status === 'delivered'">
        <button class="action-btn secondary" @click="cancelOrder">取消订单</button>
        <button class="action-btn primary" @click="confirmOrder">确认收货</button>
      </view>
      <view class="action-section" v-else-if="orderInfo.status === 'completed'">
        <button class="action-btn primary" @click="payOrder">立即付款</button>
      </view>
    </template>
  </view>
</template>

<script>
export default {
  data() {
    return {
      orderId: '',
      orderInfo: null
    };
  },
  computed: {
    currentStatusText() {
      if (!this.orderInfo) return '';
      const statusMap = {
        pending: '订单已发布',
        accepted: '骑手已接单',
        delivered: '骑手已送达',
        completed: '用户已收货',
        paid: '用户已付款',
        cancelled: '订单已取消'
      };
      return statusMap[this.orderInfo.status] || '未知状态';
    },
    currentStatusDesc() {
      if (!this.orderInfo) return '';
      const descMap = {
        pending: '正在努力寻找骑手，请稍候',
        accepted: '骑手正在前往取货点',
        delivered: '骑手已送达，请确认收货',
        completed: '订单已成功完成，请付款',
        paid: '订单已完成，感谢使用',
        cancelled: '订单已取消'
      };
      return descMap[this.orderInfo.status] || '';
    }
  },
  onLoad(options) {
    if (options.id) {
      this.orderId = options.id;
      this.loadOrderDetail();
    }
  },
  methods: {
    // 加载订单详情
    loadOrderDetail() {
      uni.showLoading({ title: '加载订单中...' });
      // 尝试调用云对象
      try {
        const orderCloud = uniCloud.importObject('order');
        // 调用云对象获取订单详情
        orderCloud.getUserOrders()
          .then((res) => {
            uni.hideLoading();
            if (res.errCode === 0 && res.data) {
              // 查找匹配的订单
              const foundOrder = res.data.find(order => String(order._id) === String(this.orderId));
              if (foundOrder) {
                // 转换订单数据格式
                this.orderInfo = this.formatOrder(foundOrder);
                // 每30秒自动更新订单状态
                this.startStatusUpdate();
              } else {
                uni.showToast({
                  title: '找不到该订单',
                  icon: 'none'
                });
                setTimeout(() => {
                  uni.navigateBack();
                }, 1500);
              }
            } else {
              uni.showToast({
                title: '加载订单失败',
                icon: 'none'
              });
              // 使用模拟数据
              this.useMockData();
            }
          })
          .catch((err) => {
            uni.hideLoading();
            console.error('获取订单失败:', err);
            uni.showToast({
              title: '网络错误，使用模拟数据',
              icon: 'none'
            });
            // 使用模拟数据
            this.useMockData();
          });
      } catch (error) {
        uni.hideLoading();
        console.error('初始化云对象失败:', error);
        uni.showToast({
          title: '云服务初始化失败，使用模拟数据',
          icon: 'none'
        });
        // 使用模拟数据
        this.useMockData();
      }
    },
    // 使用模拟数据
    useMockData() {
      this.orderInfo = {
        id: this.orderId,
        orderNo: 'WD20240408001',
        type: '取快递',
        status: 'accepted',
        createTime: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString(),
        rider: {
          name: '骑手小王',
          phone: '138****8888',
          avatar: '/static/logo.png'
        },
        pickupLocation: '菜鸟驿站',
        deliveryLocation: '梅园宿舍',
        remarks: '请尽快取件',
        price: {
          goods: '10.00',
          delivery: 5.5,
          total: 15.5
        }
      };
    },
    // 格式化订单数据
    formatOrder(order) {
      const typeMap = {
        express: '取快递',
        food: '拿外卖',
        queue: '帮排队',
        buy: '帮买'
      };
      
      let pickupLocation = '未知地点';
      let deliveryLocation = '未知地点';
      
      if (order.expressInfo) {
        pickupLocation = order.expressInfo.pickupLocation || pickupLocation;
        deliveryLocation = order.expressInfo.deliveryLocation || deliveryLocation;
      } else if (order.foodInfo) {
        pickupLocation = order.foodInfo.pickupLocation || pickupLocation;
        deliveryLocation = order.foodInfo.deliveryLocation || deliveryLocation;
      } else if (order.queueInfo) {
        pickupLocation = order.queueInfo.queueLocation || pickupLocation;
        deliveryLocation = '无需送达';
      } else if (order.buyInfo) {
        pickupLocation = order.buyInfo.buyLocation || pickupLocation;
        deliveryLocation = order.buyInfo.deliveryLocation || deliveryLocation;
      }
      
      return {
        id: order._id,
        orderNo: order.orderNo || order._id,
        type: typeMap[order.type] || order.type,
        status: order.status,
        createTime: order.createdAt ? new Date(order.createdAt).toLocaleString() : new Date().toLocaleString(),
        updatedAt: order.updatedAt ? new Date(order.updatedAt).toLocaleString() : null,
        rider: {
          name: order.riderName || '未知',
          phone: '138****8888', // 隐藏真实手机号
          avatar: '/static/logo.png'
        },
        pickupLocation: pickupLocation,
        deliveryLocation: deliveryLocation,
        remarks: order.remarks || '无',
        price: {
          goods: '未知',
          delivery: order.price || 0,
          total: order.price || 0
        }
      };
    },
    // 启动订单状态自动更新
    startStatusUpdate() {
      this.statusUpdateInterval = setInterval(() => {
        this.loadOrderDetail();
      }, 30000); // 每30秒更新一次
    },
    // 停止订单状态自动更新
    stopStatusUpdate() {
      if (this.statusUpdateInterval) {
        clearInterval(this.statusUpdateInterval);
      }
    },
    contactRider() {
      uni.switchTab({
        url: '/pages/message/message'
      });
      // 这里可以添加跳转到具体骑手聊天的逻辑
    },
    cancelOrder() {
      uni.showModal({
        title: '取消订单',
        content: '确定要取消订单吗？',
        success: (res) => {
          if (res.confirm) {
            // 从本地存储获取所有订单
            const orders = uni.getStorageSync('orders') || {
              inProgressOrders: [],
              completedOrders: [],
              canceledOrders: []
            };
            
            // 查找并更新订单状态
            let updated = false;
            for (let i = 0; i < orders.inProgressOrders.length; i++) {
              if (orders.inProgressOrders[i].id === this.orderId) {
                // 将订单从进行中移到已取消
                const canceledOrder = orders.inProgressOrders.splice(i, 1)[0];
                canceledOrder.status = '已取消';
                orders.canceledOrders.unshift(canceledOrder);
                updated = true;
                break;
              }
            }
            
            if (updated) {
              // 保存更新后的订单数据
              uni.setStorageSync('orders', orders);
              
              uni.showToast({
                title: '订单已取消',
                icon: 'success'
              });
              setTimeout(() => {
                uni.navigateBack();
              }, 1500);
            }
          }
        }
      });
    },
    confirmOrder() {
      uni.showModal({
        title: '确认收货',
        content: '确定已收到商品吗？',
        success: (res) => {
          if (res.confirm) {
            // 确保orderId存在
            if (!this.orderId) {
              uni.showToast({
                title: '订单ID不存在',
                icon: 'none'
              });
              return;
            }
            
            // 调用云对象更新订单状态为已收货
            uni.showLoading({ title: '确认收货中...' });
            // 尝试调用云对象
            try {
              const orderCloud = uniCloud.importObject('order');
              orderCloud.updateOrderStatus(this.orderId, 'completed')
                .then((res) => {
                  uni.hideLoading();
                  if (res.errCode === 0) {
                    uni.showToast({
                      title: '确认收货成功',
                      icon: 'success'
                    });
                    // 重新加载订单详情
                    this.loadOrderDetail();
                  } else {
                    uni.showToast({
                      title: '确认收货失败',
                      icon: 'none'
                    });
                  }
                })
                .catch((err) => {
                  uni.hideLoading();
                  console.error('确认收货失败:', err);
                  uni.showToast({
                    title: '网络错误，请稍后重试',
                    icon: 'none'
                  });
                });
            } catch (error) {
              uni.hideLoading();
              console.error('初始化云对象失败:', error);
              uni.showToast({
                title: '云服务初始化失败',
                icon: 'none'
              });
            }
          }
        }
      });
    },
    payOrder() {
      // 跳转到支付页面
      const url = '/pages/payment/payment?orderId=' + this.orderId + '&price=' + this.orderInfo.price.total;
      uni.navigateTo({
        url: url,
        success: function() {
          console.log('跳转成功');
        },
        fail: function(error) {
          console.log('跳转失败:', error);
          uni.showToast({
            title: '跳转失败: ' + error.errMsg,
            icon: 'none',
            duration: 3000
          });
        }
      });
    }
  },
  onUnload() {
    // 页面卸载时停止自动更新
    this.stopStatusUpdate();
  }
};
</script>

<style scoped>
.order-detail-container {
  background-color: #f8fafb;
  min-height: 100vh;
  padding: 0;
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

/* 地图区域 */
.map-section {
  position: relative;
  height: 400rpx;
  width: 100%;
}

.map-image {
  width: 100%;
  height: 100%;
  border-radius: 0;
}

.map-markers {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.marker {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translate(-50%, -50%);
}

.marker.pickup {
  top: 20%;
  left: 30%;
}

.marker.delivery {
  top: 70%;
  left: 70%;
}

.marker-text {
  background-color: rgba(0, 73, 84, 0.8);
  color: white;
  padding: 8rpx 16rpx;
  border-radius: 16rpx;
  font-size: 24rpx;
  margin-bottom: 8rpx;
}

.map-status {
  position: absolute;
  bottom: 20rpx;
  left: 20rpx;
  right: 20rpx;
  background-color: rgba(255, 255, 255, 0.9);
  padding: 20rpx;
  border-radius: 16rpx;
  backdrop-filter: blur(10rpx);
}

.status-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #004954;
  margin-bottom: 8rpx;
  display: block;
}

.status-desc {
  font-size: 24rpx;
  color: #666666;
}

/* 时间线 */
.status-timeline {
  background-color: #ffffff;
  padding: 30rpx 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.timeline-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #191c1d;
  margin-bottom: 30rpx;
  display: block;
}

.timeline-item {
  display: flex;
  margin-bottom: 30rpx;
  position: relative;
}

.timeline-item::before {
  content: '';
  position: absolute;
  left: 20rpx;
  top: 40rpx;
  bottom: -30rpx;
  width: 2rpx;
  background-color: #e0e0e0;
}

.timeline-item:last-child::before {
  display: none;
}

.timeline-item:last-child {
  margin-bottom: 0;
}

.timeline-dot {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  background-color: #e0e0e0;
  margin-right: 20rpx;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.timeline-item.active .timeline-dot {
  background-color: #004954;
}

.timeline-content {
  flex: 1;
}

.timeline-text {
  font-size: 28rpx;
  color: #191c1d;
  margin-bottom: 8rpx;
  display: block;
}

.timeline-time {
  font-size: 24rpx;
  color: #999999;
}

.timeline-item.active .timeline-text {
  font-weight: 500;
  color: #004954;
}

/* 信息区域 */
.info-section,
.rider-section,
.delivery-section {
  background-color: #ffffff;
  border-radius: 0;
  padding: 30rpx 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #191c1d;
  margin-bottom: 20rpx;
  display: block;
}

.info-item,
.delivery-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.info-item:last-child,
.delivery-item:last-child {
  border-bottom: none;
}

.info-label,
.delivery-label {
  font-size: 28rpx;
  color: #666666;
}

.info-value,
.delivery-value {
  font-size: 28rpx;
  color: #191c1d;
}

.info-value.price {
  font-size: 32rpx;
  font-weight: 600;
  color: #ff4d4f;
}

/* 骑手信息 */
.rider-info {
  display: flex;
  align-items: center;
}

.rider-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  margin-right: 20rpx;
}

.rider-details {
  flex: 1;
}

.rider-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #191c1d;
  margin-bottom: 8rpx;
  display: block;
}

.rider-phone {
  font-size: 28rpx;
  color: #666666;
}

.contact-btn {
  background-color: #004954;
  color: #ffffff;
  font-size: 28rpx;
  padding: 12rpx 24rpx;
  border-radius: 16rpx;
  border: none;
  outline: none;
  transition: all 0.2s;
}

.contact-btn:active {
  transform: scale(0.98);
  background-color: #006271;
}

/* 操作按钮 */
.action-section {
  display: flex;
  gap: 20rpx;
  padding: 20rpx;
  background-color: #ffffff;
  margin-top: 20rpx;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
  position: sticky;
  bottom: 0;
  z-index: 10;
}

.action-btn {
  flex: 1;
  height: 90rpx;
  font-size: 32rpx;
  font-weight: 600;
  border-radius: 16rpx;
  border: none;
  outline: none;
  transition: all 0.2s;
}

.action-btn:active {
  transform: scale(0.98);
}

.action-btn.primary {
  background-color: #004954;
  color: #ffffff;
}

.action-btn.secondary {
  background-color: #f0f0f0;
  color: #666666;
  border: 1rpx solid #e0e0e0;
}
</style>