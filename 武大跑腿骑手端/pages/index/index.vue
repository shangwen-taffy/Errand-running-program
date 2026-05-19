<template>
	<view class="container">



		<!-- 统计信息 -->
		<view class="stats-section">
			<view class="stat-card" @tap="goToEarningsAnalysis">
				<text class="stat-label">今日收益 (元)</text>
				<view class="stat-value-row">
					<text class="stat-value">86.40</text>
					<text class="stat-change">+12%</text>
				</view>
			</view>
			<view class="stat-card" @tap="goToCompletedOrders">
				<text class="stat-label">今日完单</text>
				<view class="stat-value-row">
					<text class="stat-value">12</text>
					<text class="stat-unit">单</text>
				</view>
			</view>
		</view>

		<!-- 订单列表 -->
		<view class="order-list" v-if="orders.length > 0">
			<view class="order-card" v-for="order in orders" :key="order._id">
				<view class="order-header">
					<view class="order-tags">
						<view :class="['tag', order.type]">{{ getOrderTypeText(order.type) }}</view>
					</view>
					<view class="order-profit">
						<text class="profit-label">预估收益</text>
						<text class="profit-value">￥{{ order.price.toFixed(1) }}</text>
					</view>
				</view>
				<view class="order-route">
					<view class="route-item">
						<view class="route-dot start"></view>
						<view class="route-info">
							<text class="route-location">{{ getPickupLocation(order) }}</text>
							<text class="route-distance">取货距离 0.8km</text>
						</view>
					</view>
					<view class="route-line"></view>
					<view class="route-item">
						<view class="route-dot end"></view>
						<view class="route-info">
							<text class="route-location">{{ getDeliveryLocation(order) }}</text>
							<text class="route-distance">送达距离 1.2km</text>
						</view>
					</view>
				</view>
				<view class="order-actions">
					<button class="action-btn detail" @tap="goToOrderDetail(order._id)">订单详情</button>
					<button class="action-btn accept" @tap="acceptOrder(order._id)">立即抢单</button>
				</view>
			</view>
		</view>
		<view v-else class="empty-state">
			<text class="empty-text">暂无待接单</text>
		</view>

	<!-- 浮动地图按钮 -->
		<button class="map-btn" @tap="showMap">
			<text class="map-icon">🗺️</text>
		</button>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				orders: []
			}
		},
		onLoad() {
			// 页面加载时获取订单数据
			this.getOrders()
		},
		methods: {
			getOrders() {
				uni.showLoading({ title: '获取订单中...' });
				// 尝试调用云对象
				try {
					const orderCloud = uniCloud.importObject('getorder');
					orderCloud.getPendingOrders()
						.then((res) => {
							uni.hideLoading();
							if (res.errCode === 0) {
								this.orders = res.data;
							} else {
								uni.showToast({
									title: res.errMsg || '获取订单失败',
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
				this.orders = [
					{
						_id: '1',
						type: 'express',
						price: 5.5,
						status: 'pending',
						expressInfo: {
							pickupLocation: '菜鸟驿站',
							deliveryLocation: '梅园宿舍'
						}
					},
					{
						_id: '2',
						type: 'food',
						price: 4.0,
						status: 'pending',
						foodInfo: {
							pickupLocation: '桂园食堂',
							deliveryLocation: '枫园宿舍'
						}
					},
					{
						_id: '3',
						type: 'buy',
						price: 6.5,
						status: 'pending',
						buyInfo: {
							buyLocation: '工学部超市',
							deliveryLocation: '信息学部宿舍'
						}
					}
				];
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
			goToEarningsAnalysis() {
				// 跳转到收益分析页
				uni.navigateTo({
					url: '/pages/earningsAnalysis/earningsAnalysis'
				})
			},
			goToCompletedOrders() {
				// 跳转到已完成订单页
				uni.navigateTo({
					url: '/pages/completedOrders/completedOrders'
				})
			},
			goToOrderDetail(orderId) {
				// 跳转到订单详情页
				uni.navigateTo({
					url: `/pages/orderDetail/orderDetail?id=${orderId}`
				})
			},
			acceptOrder(orderId) {
				// 抢单成功逻辑
				uni.navigateTo({
					url: `/pages/orderSuccess/orderSuccess?id=${orderId}`
				})
			},
			showMap() {
				// 显示地图预览
				uni.showToast({
					title: '地图功能开发中',
					icon: 'none'
				})
			}
		},
		onShareAppMessage() {
			return {
				title: '武大跑腿 - 骑手端',
				path: '/pages/index/index',
				imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wu%20University%20Errand%20Service%20Rider%20App%20Logo%2C%20professional%20delivery%20service%2C%20blue%20and%20green%20color%20scheme&image_size=square'
			};
		},
		onShareTimeline() {
			return {
				title: '武大跑腿 - 骑手端',
				imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wu%20University%20Errand%20Service%20Rider%20App%20Logo%2C%20professional%20delivery%20service%2C%20blue%20and%20green%20color%20scheme&image_size=square'
			};
		}
	}
</script>

<style scoped>
	.container {
		padding: 0 16rpx;
		background-color: #D5EBE1;
		min-height: 100vh;
		padding-bottom: 120rpx;
	}

	/* 顶部栏样式 */
	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 20rpx 0;
	}

	.header-left {
		display: flex;
		align-items: center;
		gap: 12rpx;
	}

	.avatar-wrapper {
		position: relative;
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
		overflow: hidden;
		border: 2rpx solid rgba(0, 95, 102, 0.1);
	}

	.avatar {
		width: 100%;
		height: 100%;
	}

	.online-indicator {
		position: absolute;
		bottom: 0;
		right: 0;
		width: 24rpx;
		height: 24rpx;
		background-color: #22c55e;
		border: 4rpx solid #ffffff;
		border-radius: 50%;
	}

	.user-info {
		display: flex;
		flex-direction: column;
		gap: 4rpx;
	}

	.user-name {
		font-size: 32rpx;
		font-weight: bold;
		color: #191c1d;
	}

	.online-status {
		display: flex;
		align-items: center;
		gap: 4rpx;
	}

	.status-icon {
		font-size: 16rpx;
		color: #22c55e;
	}

	.status-text {
			font-size: 20rpx;
			color: #6CA8AF;
			font-weight: 500;
		}

		.header-right {
			background-color: #D5EBE1;
			padding: 12rpx 32rpx;
			border-radius: 50rpx;
		}

		.balance {
			font-size: 28rpx;
			font-weight: bold;
			color: #6CA8AF;
		}

	/* 统计信息样式 */
	.stats-section {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16rpx;
		margin: 20rpx 0;
	}

	.stat-card {
		background-color: #6CA8AF;
		padding: 40rpx 32rpx;
		border-radius: 32rpx;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
		border: 1rpx solid #6CA8AF;
	}

	.stat-label {
		font-size: 22rpx;
		color: #ffffff;
		font-weight: 500;
		margin-bottom: 8rpx;
		display: block;
	}

	.stat-value-row {
		display: flex;
		align-items: baseline;
		gap: 8rpx;
	}

	.stat-value {
			font-size: 48rpx;
			font-weight: bold;
			color: #ffffff;
		}

		.stat-change {
			font-size: 24rpx;
			color: rgba(255, 255, 255, 0.8);
			font-weight: bold;
		}

	.stat-unit {
		font-size: 24rpx;
		color: rgba(255, 255, 255, 0.8);
		font-weight: 500;
	}

	/* 订单列表样式 */
	.order-list {
		margin-top: 16rpx;
		gap: 16rpx;
		display: flex;
		flex-direction: column;
	}

	.order-card {
		background-color: #6CA8AF;
		padding: 20rpx;
		border-radius: 20rpx;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
		border: 1rpx solid #6CA8AF;
	}

	.order-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: 20rpx;
	}

	.order-tags {
		display: flex;
		gap: 6rpx;
	}

	.tag {
		padding: 2rpx 12rpx;
		border-radius: 12rpx;
		font-size: 16rpx;
		font-weight: bold;
	}

	.tag.express {
			background-color: rgba(255, 255, 255, 0.2);
			color: #ffffff;
		}

		.tag.large {
			background-color: rgba(255, 255, 255, 0.2);
			color: #ffffff;
		}

		.tag.food {
			background-color: rgba(255, 255, 255, 0.2);
			color: #ffffff;
		}

		.tag.buy {
			background-color: rgba(255, 255, 255, 0.2);
			color: #ffffff;
		}

	.order-profit {
		text-align: right;
	}

	.profit-label {
		font-size: 16rpx;
		color: rgba(255, 255, 255, 0.8);
		display: block;
		margin-bottom: 2rpx;
	}

	.profit-value {
			font-size: 28rpx;
			font-weight: bold;
			color: #ffffff;
		}

	/* 订单路线样式 */
	.order-route {
		position: relative;
		margin-bottom: 20rpx;
	}

	.route-item {
		display: flex;
		align-items: flex-start;
		gap: 12rpx;
		position: relative;
		z-index: 1;
	}

	.route-item:first-child {
		margin-bottom: 20rpx;
	}

	.route-dot {
		width: 32rpx;
		height: 32rpx;
		border-radius: 50%;
		flex-shrink: 0;
		margin-top: 4rpx;
	}

	.route-dot.start {
			background-color: rgba(108, 168, 175, 0.1);
			position: relative;
		}

		.route-dot.start::after {
			content: '';
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			width: 10rpx;
			height: 10rpx;
			background-color: #6CA8AF;
			border-radius: 50%;
		}

	.route-dot.end {
		background-color: rgba(108, 168, 175, 0.1);
		position: relative;
	}

	.route-dot.end::after {
		content: '';
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 10rpx;
		height: 10rpx;
		background-color: #6CA8AF;
		border-radius: 50%;
	}

	.route-info {
		flex: 1;
	}

	.route-location {
		font-size: 24rpx;
		font-weight: 600;
		color: #ffffff;
		display: block;
		margin-bottom: 2rpx;
	}

	.route-distance {
		font-size: 18rpx;
		color: rgba(255, 255, 255, 0.8);
	}

	.route-line {
		position: absolute;
		left: 15rpx;
		top: 36rpx;
		bottom: 36rpx;
		width: 2rpx;
		background-color: rgba(108, 168, 175, 0.3);
	}

	/* 订单时限样式 */
	.order-time-limit {
		display: flex;
		align-items: center;
		gap: 6rpx;
		margin-bottom: 20rpx;
	}

	.time-icon {
		font-size: 18rpx;
	}

	.time-text {
		font-size: 16rpx;
		color: #3f484a;
	}

	/* 订单操作按钮样式 */
	.order-actions {
		display: flex;
		gap: 12rpx;
	}

	.action-btn {
		flex: 1;
		padding: 14rpx 0;
		border-radius: 40rpx;
		font-size: 22rpx;
		font-weight: bold;
		transition: all 0.3s ease;
		border: none;
	}

	.action-btn.detail {
			background-color: rgba(255, 255, 255, 0.2);
			color: #ffffff;
			border: 2rpx solid rgba(255, 255, 255, 0.3);
		}

		.action-btn.accept {
			background-color: rgba(255, 255, 255, 0.3);
			color: #6CA8AF;
			flex: 1.5;
			box-shadow: 0 4rpx 16rpx rgba(255, 255, 255, 0.2);
		}

	/* 浮动地图按钮样式 */
	.map-btn {
		position: fixed;
		bottom: 120rpx;
		right: 32rpx;
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
		background-color: #ffffff;
		box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
		display: flex;
		align-items: center;
		justify-content: center;
		border: none;
		z-index: 999;
	}

	.map-icon {
		font-size: 40rpx;
		color: #005f66;
	}

	/* 空状态样式 */
	.empty-state {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 400rpx;
		flex-direction: column;
	}

	.empty-text {
		font-size: 32rpx;
		color: rgba(255, 255, 255, 0.8);
		font-weight: 500;
	}

</style>
