<template>
  <view class="order-container">
    <!-- Status Tabs -->
    <view class="tabs-container">
      <scroll-view scroll-x="true" class="tabs-scroll" scroll-with-animation>
        <view class="tabs">
          <view 
            v-for="(tab, index) in tabs" 
            :key="index" 
            class="tab-item" 
            :class="{ active: activeTab === index }"
            @click="switchTab(index)"
          >
            <text class="tab-text">{{ tab.text }}</text>
            <view class="tab-indicator" v-if="activeTab === index"></view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- Order List -->
    <view class="order-list">
      <view v-if="activeTab === 0" class="order-section">
        <view v-if="pendingOrders.length === 0" class="empty-order">
          <text class="empty-text">暂无待接单的订单</text>
        </view>
        <view v-for="order in pendingOrders" :key="order.id" class="order-item" @click="goToDetail(order.id)">
          <view class="order-header">
            <view class="order-info">
              <text class="order-type">{{ order.type }}</text>
              <text class="order-status pending">{{ order.status }}</text>
            </view>
            <text class="order-number">{{ order.orderNo }}</text>
          </view>
          <view class="order-content">
            <text class="order-desc">{{ order.desc }}</text>
          </view>
          <view class="order-footer">
            <text class="order-price">¥{{ order.price }}</text>
            <view class="order-actions">
              <button class="action-btn secondary" @click.stop="cancelOrderPending(order.id)">取消订单</button>
            </view>
          </view>
        </view>
      </view>

      <view v-if="activeTab === 1" class="order-section">
        <view v-if="inProgressOrders.length === 0" class="empty-order">
          <text class="empty-text">暂无进行中的订单</text>
        </view>
        <view v-for="order in inProgressOrders" :key="order.id" class="order-item" @click="goToDetail(order.id)">
          <view class="order-header">
            <view class="order-info">
              <text class="order-type">{{ order.type }}</text>
              <text class="order-status">{{ order.status }}</text>
            </view>
            <text class="order-number">{{ order.orderNo }}</text>
          </view>
          <view class="order-content">
            <text class="order-desc">{{ order.desc }}</text>
          </view>
          <view class="order-footer">
            <text class="order-price">¥{{ order.price }}</text>
            <view class="order-actions">
            <button class="action-btn secondary" @click.stop="contactRider(order.id)">联系骑手</button>
            <button class="action-btn secondary" @click.stop="cancelOrder(order.id)">取消订单</button>
            <button class="action-btn primary" @click.stop="confirmOrder(order.id)">确认收货</button>
          </view>
          </view>
        </view>
      </view>

      <view v-if="activeTab === 2" class="order-section">
        <view v-if="completedOrders.length === 0" class="empty-order">
          <text class="empty-text">暂无已完成的订单</text>
        </view>
        <view v-for="order in completedOrders" :key="order.id" class="order-item" @click="goToDetail(order.id)">
          <view class="order-header">
            <view class="order-info">
              <text class="order-type">{{ order.type }}</text>
              <text class="order-status completed">{{ order.status }}</text>
            </view>
            <text class="order-number">{{ order.orderNo }}</text>
          </view>
          <view class="order-content">
            <text class="order-desc">{{ order.desc }}</text>
          </view>
          <view class="order-footer">
            <text class="order-price">¥{{ order.price }}</text>
            <view class="order-actions">
              <button 
                class="action-btn secondary" 
                @click.stop="payOrder(order.id, order.price)"
              >
                在线支付
              </button>
              <button 
                v-if="!order.evaluated" 
                class="action-btn primary" 
                @click.stop="evaluateOrder(order.id)"
              >
                评价订单
              </button>
              <text v-else class="evaluated-text">已评价</text>
            </view>
          </view>
        </view>
      </view>

      <view v-if="activeTab === 3" class="order-section">
        <view v-if="canceledOrders.length === 0" class="empty-order">
          <text class="empty-text">暂无已取消的订单</text>
        </view>
        <view v-for="order in canceledOrders" :key="order.id" class="order-item" @click="goToDetail(order.id)">
          <view class="order-header">
            <view class="order-info">
              <text class="order-type">{{ order.type }}</text>
              <text class="order-status canceled">{{ order.status }}</text>
            </view>
            <text class="order-number">{{ order.orderNo }}</text>
          </view>
          <view class="order-content">
            <text class="order-desc">{{ order.desc }}</text>
          </view>
          <view class="order-footer">
            <text class="order-price">¥{{ order.price }}</text>
            <view class="order-actions">
              <button class="action-btn secondary" @click.stop="deleteOrder(order.id)">删除订单</button>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      tabs: [
        { text: '待接单', key: 'pending' },
        { text: '进行中', key: 'inProgress' },
        { text: '已完成', key: 'completed' },
        { text: '已取消', key: 'canceled' }
      ],
      activeTab: 0,
      pendingOrders: [],
      inProgressOrders: [],
      completedOrders: [],
      canceledOrders: []
    };
  },
  onLoad() {
    // 从本地存储加载订单数据
    this.loadOrders();
  },
  onShow() {
    // 每次页面显示时重新加载订单数据
    this.loadOrders();
  },
  methods: {
    // 加载订单数据
    loadOrders() {
      uni.showLoading({ title: '加载订单中...' });
      // 尝试调用云对象
      try {
        const orderCloud = uniCloud.importObject('order');
        orderCloud.getUserOrders()
          .then((res) => {
            uni.hideLoading();
            if (res.errCode === 0) {
              // 清空现有订单
              this.pendingOrders = [];
              this.inProgressOrders = [];
              this.completedOrders = [];
              this.canceledOrders = [];
              
              // 分类订单
              res.data.forEach(order => {
                const orderItem = this.formatOrder(order);
                switch (order.status) {
                  case 'pending':
                    this.pendingOrders.push(orderItem);
                    break;
                  case 'accepted':
                  case 'delivered':
                    this.inProgressOrders.push(orderItem);
                    break;
                  case 'completed':
                  case 'paid':
                    this.completedOrders.push(orderItem);
                    break;
                  case 'cancelled':
                    this.canceledOrders.push(orderItem);
                    break;
                }
              });
              // 保存到本地存储
              this.saveOrders();
            } else {
              uni.showToast({
                title: res.errMsg || '加载订单失败',
                icon: 'none'
              });
              // 使用模拟数据
              this.useMockData();
            }
          })
          .catch((err) => {
            uni.hideLoading();
            console.error('调用云对象失败:', err);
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
      // 模拟待接单订单
      this.pendingOrders = [
        {
          id: '1',
          type: '取快递',
          status: '待接单',
          orderNo: 'WD20240408001',
          desc: '菜鸟驿站 • 梅园宿舍',
          price: 5.5
        },
        {
          id: '2',
          type: '拿外卖',
          status: '待接单',
          orderNo: 'WD20240408002',
          desc: '桂园食堂 • 枫园宿舍',
          price: 4.0
        }
      ];
      
      // 模拟进行中订单
      this.inProgressOrders = [
        {
          id: '3',
          type: '帮买',
          status: '进行中',
          orderNo: 'WD20240407001',
          desc: '工学部超市 • 信息学部宿舍',
          price: 6.5
        }
      ];
      
      // 模拟已完成订单
      this.completedOrders = [
        {
          id: '4',
          type: '取快递',
          status: '已完成',
          orderNo: 'WD20240406001',
          desc: '菜鸟驿站 • 湖滨宿舍',
          price: 5.0,
          evaluated: true
        },
        {
          id: '5',
          type: '拿外卖',
          status: '已完成',
          orderNo: 'WD20240405001',
          desc: '梅园食堂 • 信息学部宿舍',
          price: 4.0,
          evaluated: false
        }
      ];
      
      // 模拟已取消订单
      this.canceledOrders = [
        {
          id: '6',
          type: '帮排队',
          status: '已取消',
          orderNo: 'WD20240404001',
          desc: '万林博物馆 • 万林博物馆',
          price: 8.0
        }
      ];
      // 保存到本地存储
      this.saveOrders();
    },
    // 格式化云数据库订单为本地格式
    formatOrder(order) {
      const typeMap = {
        express: '取快递',
        food: '拿外卖',
        queue: '帮排队',
        buy: '帮买'
      };
      const statusMap = {
        pending: '待接单',
        accepted: '进行中',
        delivered: '骑手已送达',
        completed: '已完成',
        paid: '用户已付款',
        cancelled: '已取消'
      };
      
      let desc = '';
      if (order.expressInfo) {
        desc = `${order.expressInfo.company || ''} • ${order.expressInfo.pickupLocation || ''}`;
      } else if (order.foodInfo) {
        desc = `${order.foodInfo.platform || ''} • ${order.foodInfo.pickupLocation || ''}`;
      } else if (order.queueInfo) {
        desc = `${order.queueInfo.queueType || ''} • ${order.queueInfo.queueLocation || ''}`;
      } else if (order.buyInfo) {
        desc = `${order.buyInfo.buyLocation || ''} • ${(order.buyInfo.itemDescription || '').substring(0, 20)}...`;
      }
      
      return {
        id: order._id,
        type: typeMap[order.type] || order.type,
        status: statusMap[order.status] || order.status,
        orderNo: order.orderNo || order._id,
        desc: desc,
        price: order.price,
        details: order
      };
    },
    // 保存订单数据到本地存储
    saveOrders() {
      const orders = {
        pendingOrders: this.pendingOrders,
        inProgressOrders: this.inProgressOrders,
        completedOrders: this.completedOrders,
        canceledOrders: this.canceledOrders
      };
      uni.setStorageSync('orders', orders);
    },
    switchTab(index) {
      this.activeTab = index;
    },
    goToDetail(orderId) {
      uni.navigateTo({
        url: '/pages/order-detail/order-detail?id=' + orderId
      });
    },
    contactRider(orderId) {
      uni.switchTab({
        url: '/pages/message/message'
      });
      // 这里可以添加跳转到具体骑手聊天的逻辑
    },
    confirmOrder(orderId) {
      // 调用云对象更新订单状态
      uni.showLoading({ title: '确认收货中...' });
      // 尝试调用云对象
      try {
        const orderCloud = uniCloud.importObject('order');
        orderCloud.updateOrderStatus(orderId, 'completed')
          .then((res) => {
            uni.hideLoading();
            if (res.errCode === 0) {
              // 查找订单索引
              const index = this.inProgressOrders.findIndex(order => order.id === orderId);
              if (index !== -1) {
                // 获取订单对象
                const order = this.inProgressOrders[index];
                // 更新订单状态
                order.status = '已完成';
                // 从进行中列表移除
                this.inProgressOrders.splice(index, 1);
                // 添加到已完成列表
                this.completedOrders.unshift(order);
                uni.showToast({
                  title: '确认收货成功',
                  icon: 'success'
                });
                // 保存订单数据
                this.saveOrders();
              }
            } else {
              uni.showToast({
                title: res.errMsg || '确认收货失败',
                icon: 'none'
              });
            }
          })
          .catch((err) => {
            uni.hideLoading();
            console.error('调用云对象失败:', err);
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
    },
    cancelOrder(orderId) {
      // 调用云对象更新订单状态
      uni.showLoading({ title: '取消订单中...' });
      // 尝试调用云对象
      try {
        const orderCloud = uniCloud.importObject('order');
        orderCloud.updateOrderStatus(orderId, 'cancelled')
          .then((res) => {
            uni.hideLoading();
            if (res.errCode === 0) {
              // 查找订单索引
              const index = this.inProgressOrders.findIndex(order => order.id === orderId);
              if (index !== -1) {
                // 获取订单对象
                const order = this.inProgressOrders[index];
                // 更新订单状态
                order.status = '已取消';
                // 从进行中列表移除
                this.inProgressOrders.splice(index, 1);
                // 添加到已取消列表
                this.canceledOrders.unshift(order);
                uni.showToast({
                  title: '订单取消成功',
                  icon: 'success'
                });
                // 保存订单数据
                this.saveOrders();
              }
            } else {
              uni.showToast({
                title: res.errMsg || '取消订单失败',
                icon: 'none'
              });
            }
          })
          .catch((err) => {
            uni.hideLoading();
            console.error('调用云对象失败:', err);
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
    },
    evaluateOrder(orderId) {
      uni.navigateTo({
        url: '/pages/evaluate/evaluate?orderId=' + orderId
      });
    },
    payOrder(orderId, price) {
      uni.navigateTo({
        url: '/pages/payment/payment?orderId=' + orderId + '&price=' + price
      });
    },
    cancelOrderPending(orderId) {
      // 调用云对象更新订单状态
      uni.showLoading({ title: '取消订单中...' });
      // 尝试调用云对象
      try {
        const orderCloud = uniCloud.importObject('order');
        orderCloud.updateOrderStatus(orderId, 'cancelled')
          .then((res) => {
            uni.hideLoading();
            if (res.errCode === 0) {
              // 查找订单索引
              const index = this.pendingOrders.findIndex(order => order.id === orderId);
              if (index !== -1) {
                // 获取订单对象
                const order = this.pendingOrders[index];
                // 更新订单状态
                order.status = '已取消';
                // 从待接单列表移除
                this.pendingOrders.splice(index, 1);
                // 添加到已取消列表
                this.canceledOrders.unshift(order);
                uni.showToast({
                  title: '订单取消成功',
                  icon: 'success'
                });
                // 保存订单数据
                this.saveOrders();
              }
            } else {
              uni.showToast({
                title: res.errMsg || '取消订单失败',
                icon: 'none'
              });
            }
          })
          .catch((err) => {
            uni.hideLoading();
            console.error('调用云对象失败:', err);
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
    },
    deleteOrder(orderId) {
      // 从本地存储中删除订单
      const index = this.canceledOrders.findIndex(order => order.id === orderId);
      if (index !== -1) {
        // 从已取消列表移除
        this.canceledOrders.splice(index, 1);
        uni.showToast({
          title: '删除订单成功',
          icon: 'success'
        });
        // 保存订单数据
        this.saveOrders();
      }
    }
  }
};
</script>

<style scoped>
.order-container {
  background-color: transparent;
  min-height: 100vh;
}

.tabs-container {
  background-color: #BBD5C8;
  padding: 0 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 10;
}

.tabs {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 20rpx 0;
  width: 100%;
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  max-width: 25%;
  padding: 0 10rpx;
  position: relative;
}

.tab-text {
  font-size: 32rpx;
  color: #666666;
  font-weight: 500;
  transition: color 0.3s;
}

.tab-item.active .tab-text {
  color: #6CA8AF;
  font-weight: 600;
}

.tab-indicator {
  width: 40rpx;
  height: 6rpx;
  background-color: #6CA8AF;
  border-radius: 3rpx;
  margin-top: 8rpx;
  transition: width 0.3s;
}

.order-list {
  padding: 20rpx;
}

.order-section {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.order-item {
  background-color: #BBD5C8;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  transition: transform 0.2s;
}

.order-item:active {
  transform: scale(0.98);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.order-info {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.order-type {
  font-size: 32rpx;
  font-weight: 600;
  color: #191c1d;
}

.order-status {
  font-size: 24rpx;
  padding: 6rpx 16rpx;
  background-color: #e6f7ff;
  color: #004954;
  border-radius: 16rpx;
}

.order-status.completed {
  background-color: #f6ffed;
  color: #52c41a;
}

.order-status.pending {
  background-color: #fff7e6;
  color: #fa8c16;
}

.order-status.canceled {
  background-color: #fff2f0;
  color: #ff4d4f;
}

.order-number {
  font-size: 24rpx;
  color: #999999;
  font-family: monospace;
}

.order-content {
  margin-bottom: 20rpx;
}

.order-desc {
  font-size: 28rpx;
  color: #666666;
  line-height: 40rpx;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-price {
  font-size: 36rpx;
  font-weight: 600;
  color: #ff4d4f;
}

.order-actions {
  display: flex;
  gap: 16rpx;
}

.action-btn {
  padding: 12rpx 24rpx;
  border-radius: 16rpx;
  font-size: 24rpx;
  font-weight: 500;
  border: none;
  outline: none;
  transition: all 0.2s;
}

.action-btn:active {
  transform: scale(0.95);
}

.action-btn.primary {
  background-color: #6CA8AF;
  color: #ffffff;
}

.action-btn.secondary {
  background-color: #f0f0f0;
  color: #666666;
  border: 1rpx solid #e0e0e0;
}

.empty-order {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 100rpx 0;
  background-color: #BBD5C8;
  border-radius: 20rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}

.evaluated-text {
  font-size: 28rpx;
  color: #52c41a;
  background-color: #f6ffed;
  padding: 12rpx 24rpx;
  border-radius: 16rpx;
}
</style>