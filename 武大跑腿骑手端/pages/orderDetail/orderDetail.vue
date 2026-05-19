<template>
	<view class="container">
		<!-- 顶部导航栏 -->
		<view class="nav-bar">
			<view class="nav-left" @tap="goBack">
				<text class="back-icon">←</text>
			</view>
			<view class="nav-title">订单详情</view>
			<view class="nav-right"></view>
		</view>

		<!-- 地图 -->
		<view class="map-section" v-if="order">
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
		<view class="status-timeline" v-if="order">
			<text class="timeline-title">订单状态</text>
			<view class="timeline-item" :class="{ active: order.status === 'pending' || order.status === 'accepted' || order.status === 'delivered' || order.status === 'completed' || order.status === 'paid' || order.status === 'cancelled' }">
				<view class="timeline-dot"></view>
				<view class="timeline-content">
					<text class="timeline-text">订单已发布</text>
					<text class="timeline-time">{{ formatTime(order.createdAt) }}</text>
				</view>
			</view>
			<view class="timeline-item" :class="{ active: order.status === 'accepted' || order.status === 'delivered' || order.status === 'completed' || order.status === 'paid' || order.status === 'cancelled' }">
				<view class="timeline-dot"></view>
				<view class="timeline-content">
					<text class="timeline-text">骑手已接单</text>
					<text class="timeline-time">{{ formatTime(order.updatedAt || order.createdAt) }}</text>
				</view>
			</view>
			<view class="timeline-item" :class="{ active: order.status === 'delivered' || order.status === 'completed' || order.status === 'paid' || order.status === 'cancelled' }">
				<view class="timeline-dot"></view>
				<view class="timeline-content">
					<text class="timeline-text">骑手已送达</text>
					<text class="timeline-time">{{ formatTime(order.updatedAt || order.createdAt) }}</text>
				</view>
			</view>
			<view class="timeline-item" :class="{ active: order.status === 'completed' || order.status === 'paid' || order.status === 'cancelled' }">
				<view class="timeline-dot"></view>
				<view class="timeline-content">
					<text class="timeline-text">用户已收货</text>
					<text class="timeline-time">{{ formatTime(order.updatedAt || order.createdAt) }}</text>
				</view>
			</view>
			<view class="timeline-item" :class="{ active: order.status === 'paid' }">
				<view class="timeline-dot"></view>
				<view class="timeline-content">
					<text class="timeline-text">用户已付款</text>
					<text class="timeline-time">{{ formatTime(order.updatedAt || order.createdAt) }}</text>
				</view>
			</view>
		</view>

		<!-- 订单信息 -->
		<view class="info-section" v-if="order">
			<text class="section-title">订单信息</text>
			<view class="info-item">
				<text class="info-label">订单编号</text>
				<text class="info-value">{{ order.orderNo || order._id }}</text>
			</view>
			<view class="info-item">
				<text class="info-label">订单类型</text>
				<text class="info-value">{{ getOrderTypeText(order.type) }}</text>
			</view>
			<view class="info-item">
				<text class="info-label">订单金额</text>
				<text class="info-value price">¥{{ order.price ? order.price.toFixed(1) : '0.0' }}</text>
			</view>
		</view>

		<!-- 配送信息 -->
		<view class="delivery-section" v-if="order">
			<text class="section-title">配送信息</text>
			<view class="delivery-item">
				<text class="delivery-label">取件地点</text>
				<text class="delivery-value">{{ getPickupLocation(order) }}</text>
			</view>
			<view class="delivery-item">
				<text class="delivery-label">送达地点</text>
				<text class="delivery-value">{{ getDeliveryLocation(order) }}</text>
			</view>
			<view class="delivery-item">
				<text class="delivery-label">备注信息</text>
				<text class="delivery-value">{{ order.remarks || '无' }}</text>
			</view>
		</view>

		<!-- 用户信息 -->
		<view class="user-section" v-if="order">
			<text class="section-title">用户信息</text>
			<view class="user-info">
				<view class="user-details">
					<text class="user-name">{{ order.userName || '未知' }}</text>
					<text class="user-studentId">学号: {{ order.studentId || '未知' }}</text>
				</view>
				<button class="contact-btn" @tap="contactUser">联系用户</button>
			</view>
		</view>

		<!-- 底部操作按钮 -->
		<view class="bottom-actions" v-if="order">
			<template v-if="order.status === 'pending'">
				<button class="action-btn cancel" @tap="cancelOrder">取消订单</button>
				<button class="action-btn accept" @tap="acceptOrder">立即抢单</button>
			</template>
			<template v-else-if="order.status === 'accepted'">
				<button class="action-btn secondary" @tap="contactUser">联系用户</button>
				<button class="action-btn primary" @tap="completeDelivery">完成配送</button>
			</template>
			<template v-else-if="order.status === 'delivered'">
				<button class="action-btn secondary" @tap="contactUser">联系用户</button>
				<text class="action-text">等待用户确认收货</text>
			</template>
			<template v-else-if="order.status === 'completed'">
				<button class="action-btn secondary" @tap="contactUser">联系用户</button>
				<text class="action-text">等待用户付款</text>
			</template>
			<template v-else-if="order.status === 'paid'">
				<text class="action-text">订单已完成</text>
			</template>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				orderId: '',
				order: null
			}
		},
		computed: {
			currentStatusText() {
				if (!this.order) return '';
				const statusMap = {
					pending: '订单已发布',
					accepted: '骑手已接单',
					delivered: '骑手已送达',
					completed: '用户已收货',
					paid: '用户已付款',
					cancelled: '订单已取消'
				};
				return statusMap[this.order.status] || '未知状态';
			},
			currentStatusDesc() {
				if (!this.order) return '';
				const descMap = {
					pending: '请尽快接单，开始配送',
					accepted: '请及时取货并配送',
					delivered: '已送达，请等待用户确认收货',
					completed: '用户已收货，请等待用户付款',
					paid: '订单已完成，感谢配送',
					cancelled: '订单已取消'
				};
				return descMap[this.order.status] || '';
			}
		},
		onLoad(options) {
			// 从路由参数获取订单ID
			this.orderId = options.id || ''
			// 根据订单ID获取订单详情
			this.getOrderDetail()
		},
		methods: {
			getOrderDetail() {
				uni.showLoading({ title: '获取订单详情中...' });
				const orderCloud = uniCloud.importObject('getorder');
				orderCloud.getOrderDetail(this.orderId)
					.then((res) => {
						uni.hideLoading();
						if (res.errCode === 0 && res.data) {
							this.order = res.data;
							// 每30秒自动更新订单状态
							this.startStatusUpdate();
						} else {
							uni.hideLoading();
							// 尝试从本地存储获取订单
							this.getOrderFromLocal();
						}
					})
					.catch((err) => {
						uni.hideLoading();
						console.error('调用云对象失败:', err);
						// 尝试从本地存储获取订单
						this.getOrderFromLocal();
					});
			},
			// 从本地存储获取订单
			getOrderFromLocal() {
				const orders = uni.getStorageSync('orders') || {
					pendingOrders: [],
					inProgressOrders: [],
					completedOrders: [],
					canceledOrders: []
				};
				
				// 搜索所有订单列表
				const allOrders = [...orders.pendingOrders, ...orders.inProgressOrders, ...orders.completedOrders, ...orders.canceledOrders];
				const foundOrder = allOrders.find(order => String(order.id) === String(this.orderId));
				
				if (foundOrder) {
					this.order = foundOrder;
					// 每30秒自动更新订单状态
					this.startStatusUpdate();
				} else {
					uni.showToast({
						title: '找不到该订单',
						icon: 'none'
					});
					setTimeout(() => {
						// 尝试返回上一页，如果是第一页则跳转到订单列表
						uni.navigateBack({
							fail: () => {
								// 如果是第一页，跳转到订单列表
								uni.switchTab({
									url: '/pages/order/order'
								});
							}
						});
					}, 1500);
				}
			},
			// 启动订单状态自动更新
			startStatusUpdate() {
				this.statusUpdateInterval = setInterval(() => {
					this.getOrderDetail();
				}, 30000); // 每30秒更新一次
			},
			// 停止订单状态自动更新
			stopStatusUpdate() {
				if (this.statusUpdateInterval) {
					clearInterval(this.statusUpdateInterval);
				}
			},
			getOrderTypeText(type) {
				const typeMap = {
					express: '取快递',
					food: '拿外卖',
					queue: '帮排队',
					buy: '帮买'
				};
				return typeMap[type] || type;
			},
			getOrderStatusText(status) {
				const statusMap = {
					pending: '待接单',
					accepted: '已接单',
					completed: '已完成',
					cancelled: '已取消'
				};
				return statusMap[status] || status;
			},
			getPickupLocation(order) {
				if (order.expressInfo) return order.expressInfo.pickupLocation;
				if (order.foodInfo) return order.foodInfo.pickupLocation;
				if (order.queueInfo) return order.queueInfo.queueLocation;
				if (order.buyInfo) return order.buyInfo.buyLocation;
				return '未知地点';
			},
			getDeliveryLocation(order) {
				if (order.expressInfo) return order.expressInfo.deliveryLocation;
				if (order.foodInfo) return order.foodInfo.deliveryLocation;
				if (order.buyInfo) return order.buyInfo.deliveryLocation;
				return '未知地点';
			},
			formatTime(timestamp) {
				if (!timestamp) return '';
				const date = new Date(timestamp);
				const year = date.getFullYear();
				const month = String(date.getMonth() + 1).padStart(2, '0');
				const day = String(date.getDate()).padStart(2, '0');
				const hours = String(date.getHours()).padStart(2, '0');
				const minutes = String(date.getMinutes()).padStart(2, '0');
				return `${year}-${month}-${day} ${hours}:${minutes}`;
			},
			goBack() {
				// 返回上一页
				uni.navigateBack()
			},
			cancelOrder() {
				// 取消订单
				uni.navigateBack()
			},
			acceptOrder() {
				// 抢单成功，跳转到成功页面
				uni.navigateTo({
					url: `/pages/orderSuccess/orderSuccess?id=${this.orderId}`
				})
			},
			contactUser() {
				// 联系用户
				uni.showToast({
					title: '联系用户功能开发中',
					icon: 'none'
				});
			},
			completeDelivery() {
				// 完成配送
				uni.showModal({
					title: '完成配送',
					content: '确定已完成配送吗？',
					success: (res) => {
						if (res.confirm) {
							// 调用云对象更新订单状态为已送达
							uni.showLoading({ title: '完成配送中...' });
							const orderCloud = uniCloud.importObject('getorder');
							orderCloud.updateOrderStatus(this.orderId, 'delivered')
								.then((res) => {
									uni.hideLoading();
									if (res.errCode === 0) {
										uni.showToast({
											title: '配送完成',
											icon: 'success'
										});
										// 重新加载订单详情
										this.getOrderDetail();
									} else {
										uni.showToast({
											title: '完成配送失败',
											icon: 'none'
										});
									}
								})
								.catch((err) => {
									uni.hideLoading();
									console.error('完成配送失败:', err);
									uni.showToast({
										title: '网络错误，请稍后重试',
										icon: 'none'
									});
								});
						}
					}
				});
			}
		},
		onUnload() {
			// 页面卸载时停止自动更新
			this.stopStatusUpdate();
		}
	}
</script>

<style scoped>
	.container {
		background-color: #f8fafb;
		min-height: 100vh;
		padding: 0;
	}

	/* 顶部导航栏样式 */
	.nav-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		height: 88rpx;
		padding: 0 16rpx;
		background-color: #ffffff;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
		position: sticky;
		top: 0;
		z-index: 999;
	}

	.nav-left, .nav-right {
		width: 60rpx;
		text-align: center;
	}

	.back-icon {
		font-size: 36rpx;
		color: #191c1d;
	}

	.nav-title {
		font-size: 32rpx;
		font-weight: 600;
		color: #191c1d;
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
	.delivery-section,
	.user-section {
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

	/* 用户信息 */
	.user-info {
		display: flex;
		align-items: center;
	}

	.user-details {
		flex: 1;
	}

	.user-name {
		font-size: 32rpx;
		font-weight: 600;
		color: #191c1d;
		margin-bottom: 8rpx;
		display: block;
	}

	.user-studentId {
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

	/* 底部操作按钮 */
	.bottom-actions {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		display: flex;
		gap: 20rpx;
		padding: 20rpx;
		background-color: #ffffff;
		box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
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

	.action-btn.cancel {
		background-color: #f0f0f0;
		color: #666666;
		border: 1rpx solid #e0e0e0;
	}

	.action-btn.accept {
		background-color: #004954;
		color: #ffffff;
	}
</style>