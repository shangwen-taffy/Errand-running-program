<template>
  <!-- 评价订单页面 -->
  <view class="evaluate-container">
    <view class="evaluate-header">
      <text class="header-title">评价订单</text>
      <view class="header-close" @click="closePage">
        <text class="close-icon">✕</text>
      </view>
    </view>

    <!-- Order Info -->
    <view class="order-info-section">
      <view class="order-basic">
        <text class="order-type">{{ orderInfo.type }}</text>
        <text class="order-status">{{ orderInfo.status }}</text>
      </view>
      <text class="order-number">{{ orderInfo.orderNo }}</text>
      <text class="order-desc">{{ orderInfo.desc }}</text>
      <text class="order-price">¥{{ orderInfo.price }}</text>
    </view>

    <!-- Service Evaluation -->
    <view class="evaluation-section">
      <text class="section-title">服务评价</text>
      
      <!-- Service Rating -->
      <view class="rating-section">
        <text class="rating-label">服务评分</text>
        <view class="star-rating">
          <view 
            v-for="star in 5" 
            :key="star"
            class="star"
            :class="{ active: serviceRating >= star }"
            @click="setServiceRating(star)"
          >
            <text class="star-icon">★</text>
          </view>
        </view>
        <text class="rating-text">{{ getRatingText(serviceRating) }}</text>
      </view>

      <!-- Rider Evaluation -->
      <view class="rating-section">
        <text class="rating-label">骑手评分</text>
        <view class="star-rating">
          <view 
            v-for="star in 5" 
            :key="star"
            class="star"
            :class="{ active: riderRating >= star }"
            @click="setRiderRating(star)"
          >
            <text class="star-icon">★</text>
          </view>
        </view>
        <text class="rating-text">{{ getRatingText(riderRating) }}</text>
      </view>

      <!-- Service Tags -->
      <view class="tags-section">
        <text class="tags-label">服务标签</text>
        <view class="tags-container">
          <view 
            v-for="tag in serviceTags" 
            :key="tag.id"
            class="tag-item"
            :class="{ active: selectedServiceTags.includes(tag.id) }"
            @click="toggleServiceTag(tag.id)"
          >
            <text class="tag-text">{{ tag.text }}</text>
          </view>
        </view>
      </view>

      <!-- Evaluation Content -->
      <view class="content-section">
        <text class="content-label">评价内容</text>
        <textarea 
          class="content-input" 
          placeholder="请输入您的评价内容（可选）" 
          v-model="evaluationContent"
          rows="5"
          maxlength="200"
        ></textarea>
        <text class="content-counter">{{ evaluationContent.length }}/200</text>
      </view>
    </view>

    <!-- Submit Button -->
    <view class="submit-section">
      <button class="submit-btn" @click="submitEvaluation" :disabled="submitting">
        {{ submitting ? '提交中...' : '提交评价' }}
      </button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      orderId: '',
      orderInfo: {
        type: '',
        status: '',
        orderNo: '',
        desc: '',
        price: 0
      },
      serviceRating: 5, // 默认5星
      riderRating: 5, // 默认5星
      serviceTags: [
        { id: 1, text: '服务态度好' },
        { id: 2, text: '速度快' },
        { id: 3, text: '准时到达' },
        { id: 4, text: '认真负责' },
        { id: 5, text: '沟通顺畅' },
        { id: 6, text: '服务周到' }
      ],
      selectedServiceTags: [],
      evaluationContent: '',
      submitting: false
    };
  },
  onLoad(options) {
    // 获取订单ID
    if (options && options.orderId) {
      this.orderId = options.orderId;
      this.loadOrderInfo();
    }
  },
  methods: {
    // 加载订单信息
    loadOrderInfo() {
      // 从本地存储获取订单数据
      const orders = uni.getStorageSync('orders') || {
        inProgressOrders: [],
        completedOrders: [],
        canceledOrders: []
      };
      
      // 查找订单
      let order = null;
      const allOrders = [...orders.inProgressOrders, ...orders.completedOrders, ...orders.canceledOrders];
      for (let i = 0; i < allOrders.length; i++) {
        if (allOrders[i].id === parseInt(this.orderId)) {
          order = allOrders[i];
          break;
        }
      }
      
      if (order) {
        this.orderInfo = order;
      } else {
        uni.showToast({
          title: '订单不存在',
          icon: 'none'
        });
        setTimeout(() => {
          this.closePage();
        }, 1500);
      }
    },
    
    // 设置服务评分
    setServiceRating(rating) {
      this.serviceRating = rating;
    },
    
    // 设置骑手评分
    setRiderRating(rating) {
      this.riderRating = rating;
    },
    
    // 获取评分文本
    getRatingText(rating) {
      const ratingTexts = {
        1: '非常差',
        2: '差',
        3: '一般',
        4: '好',
        5: '非常好'
      };
      return ratingTexts[rating] || '';
    },
    
    // 切换服务标签
    toggleServiceTag(tagId) {
      const index = this.selectedServiceTags.indexOf(tagId);
      if (index > -1) {
        // 移除标签
        this.selectedServiceTags.splice(index, 1);
      } else {
        // 添加标签
        this.selectedServiceTags.push(tagId);
      }
    },
    
    // 提交评价
    submitEvaluation() {
      // 简单验证
      if (this.serviceRating === 0 || this.riderRating === 0) {
        uni.showToast({
          title: '请完成评分',
          icon: 'none'
        });
        return;
      }
      
      this.submitting = true;
      
      // 构建评价数据
      const evaluation = {
        orderId: this.orderId,
        serviceRating: this.serviceRating,
        riderRating: this.riderRating,
        serviceTags: this.selectedServiceTags.map(tagId => {
          const tag = this.serviceTags.find(t => t.id === tagId);
          return tag ? tag.text : '';
        }),
        content: this.evaluationContent,
        createTime: new Date().toISOString()
      };
      
      // 保存评价数据到本地存储
      const evaluations = uni.getStorageSync('evaluations') || [];
      evaluations.push(evaluation);
      uni.setStorageSync('evaluations', evaluations);
      
      // 更新订单状态为已评价
      this.updateOrderStatus();
      
      // 提交成功
      uni.showToast({
        title: '评价提交成功',
        icon: 'success'
      });
      
      setTimeout(() => {
        this.closePage();
      }, 1500);
    },
    
    // 更新订单状态为已评价
    updateOrderStatus() {
      const orders = uni.getStorageSync('orders') || {
        inProgressOrders: [],
        completedOrders: [],
        canceledOrders: []
      };
      
      // 查找并更新订单
      for (let i = 0; i < orders.completedOrders.length; i++) {
        if (orders.completedOrders[i].id === parseInt(this.orderId)) {
          orders.completedOrders[i].evaluated = true;
          break;
        }
      }
      
      uni.setStorageSync('orders', orders);
    },
    
    // 关闭页面
    closePage() {
      uni.navigateBack();
    }
  }
};
</script>

<style scoped>
.evaluate-container {
  background-color: #f8fafb;
  min-height: 100vh;
  padding: 0 20rpx;
}

/* Header */
.evaluate-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx 0;
  border-bottom: 1rpx solid #e0e0e0;
  background-color: #ffffff;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #191c1d;
}

.header-close {
  width: 80rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-icon {
  font-size: 40rpx;
  color: #999999;
}

/* Order Info */
.order-info-section {
  background-color: #ffffff;
  margin: 20rpx 0;
  padding: 30rpx;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.order-basic {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.order-type {
  font-size: 32rpx;
  font-weight: 600;
  color: #191c1d;
}

.order-status {
  font-size: 24rpx;
  padding: 6rpx 16rpx;
  background-color: #f6ffed;
  color: #52c41a;
  border-radius: 16rpx;
}

.order-number {
  font-size: 24rpx;
  color: #999999;
  font-family: monospace;
  display: block;
  margin-bottom: 16rpx;
}

.order-desc {
  font-size: 28rpx;
  color: #666666;
  margin-bottom: 20rpx;
  display: block;
  line-height: 40rpx;
}

.order-price {
  font-size: 36rpx;
  font-weight: 600;
  color: #ff4d4f;
  display: block;
}

/* Evaluation Section */
.evaluation-section {
  background-color: #ffffff;
  margin: 20rpx 0;
  padding: 30rpx;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #191c1d;
  margin-bottom: 30rpx;
  display: block;
}

/* Rating Section */
.rating-section {
  margin-bottom: 40rpx;
}

.rating-label {
  font-size: 28rpx;
  color: #333333;
  margin-bottom: 20rpx;
  display: block;
}

.star-rating {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.star {
  margin-right: 20rpx;
  cursor: pointer;
}

.star-icon {
  font-size: 56rpx;
  color: #e0e0e0;
  transition: all 0.2s;
}

.star.active .star-icon {
  color: #ffd700;
  text-shadow: 0 2rpx 8rpx rgba(255, 215, 0, 0.5);
}

.rating-text {
  font-size: 24rpx;
  color: #666666;
}

/* Tags Section */
.tags-section {
  margin-bottom: 40rpx;
}

.tags-label {
  font-size: 28rpx;
  color: #333333;
  margin-bottom: 20rpx;
  display: block;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.tag-item {
  padding: 12rpx 24rpx;
  background-color: #f5f5f5;
  border-radius: 20rpx;
  font-size: 24rpx;
  color: #666666;
  cursor: pointer;
  transition: all 0.2s;
}

.tag-item.active {
  background-color: #e6f7ff;
  color: #004954;
  border: 1rpx solid #91d5ff;
}

/* Content Section */
.content-section {
  margin-bottom: 30rpx;
}

.content-label {
  font-size: 28rpx;
  color: #333333;
  margin-bottom: 16rpx;
  display: block;
}

.content-input {
  width: 100%;
  background-color: #f5f5f5;
  border-radius: 16rpx;
  padding: 20rpx;
  font-size: 28rpx;
  color: #333333;
  border: none;
  outline: none;
  box-sizing: border-box;
  resize: none;
}

.content-counter {
  font-size: 20rpx;
  color: #999999;
  display: block;
  text-align: right;
  margin-top: 12rpx;
}

/* Submit Section */
.submit-section {
  padding: 20rpx 0 60rpx;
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
  transition: all 0.2s;
}

.submit-btn:active {
  transform: scale(0.98);
  background-color: #006271;
}

.submit-btn:disabled {
  background-color: #cccccc;
  color: #ffffff;
  cursor: not-allowed;
}
</style>