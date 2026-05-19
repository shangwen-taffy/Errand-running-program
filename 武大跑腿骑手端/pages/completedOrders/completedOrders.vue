<template>
	<view class="container">
		<!-- 顶部导航栏 -->
		<view class="nav-bar">
			<view class="nav-left" @tap="goBack">
				<text class="back-icon">←</text>
			</view>
			<view class="nav-title">已完成订单</view>
			<view class="nav-right"></view>
		</view>

		<!-- 订单列表 -->
		<view class="order-list">
			<view v-if="completedOrders.length === 0" class="empty-order">
				<text class="empty-text">暂无已完成的订单</text>
			</view>
			<view v-for="order in completedOrders" :key="order.id" class="order-card">
				<view class="order-header">
					<view class="order-tags">
						<view class="tag" :class="order.tagClass">{{ order.tag1 }}</view>
						<view class="tag large">{{ order.tag2 }}</view>
					</view>
					<view class="order-profit">
						<text class="profit-label">预估收益</text>
						<text class="profit-value">{{ order.profit }}</text>
					</view>
				</view>
				<view class="order-route">
					<view class="route-item">
						<view class="route-dot start"></view>
						<view class="route-info">
							<text class="route-location">{{ order.startLocation }}</text>
							<text class="route-distance">{{ order.startDistance }}</text>
						</view>
					</view>
					<view class="route-line"></view>
					<view class="route-item">
						<view class="route-dot end"></view>
						<view class="route-info">
							<text class="route-location">{{ order.endLocation }}</text>
							<text class="route-distance">{{ order.endDistance }}</text>
						</view>
					</view>
				</view>
				<view class="order-time-limit">
					<text class="time-icon">✅</text>
					<text class="time-text">订单已完成</text>
				</view>
				<view class="order-footer">
					<text class="order-time">{{ order.completeTime }}</text>
					<text class="order-status">{{ order.status }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			completedOrders: [
				{
					id: 1,
					tag1: '取快递',
					tag2: '大件',
					tagClass: 'express',
					profit: '￥12.5',
					startLocation: '西区菜鸟驿站',
					startDistance: '取货距离 0.8km',
					endLocation: '12号宿舍楼',
					endDistance: '送达距离 1.2km',
					completeTime: '2025-03-31 14:30',
					status: '已完成'
				},
				{
					id: 2,
					tag1: '拿外卖',
					tagClass: 'food',
					profit: '￥8.0',
					startLocation: '北门商业街',
					startDistance: '取货距离 1.5km',
					endLocation: '图书馆二楼自习区',
					endDistance: '送达距离 0.4km',
					completeTime: '2025-03-31 13:15',
					status: '已完成'
				},
				{
					id: 3,
					tag1: '帮排队',
					tagClass: 'express',
					profit: '￥10.0',
					startLocation: '行政楼1楼',
					startDistance: '距离 0.5km',
					endLocation: '行政楼1楼',
					endDistance: '距离 0.5km',
					completeTime: '2025-03-31 11:45',
					status: '已完成'
				},
				{
					id: 4,
					tag1: '帮买',
					tagClass: 'food',
					profit: '￥15.0',
					startLocation: '学校超市',
					startDistance: '取货距离 1.0km',
					endLocation: '5号宿舍楼',
					endDistance: '送达距离 0.6km',
					completeTime: '2025-03-31 10:30',
					status: '已完成'
				}
			]
		};
	},
	onLoad() {
		// 从本地存储加载已完成订单数据
		this.loadCompletedOrders();
	},
	methods: {
		loadCompletedOrders() {
			const orders = uni.getStorageSync('riderOrders') || {
				completedOrders: []
			};
			if (orders.completedOrders && orders.completedOrders.length > 0) {
				this.completedOrders = orders.completedOrders;
			}
		},
		goBack() {
			// 返回上一页
			uni.navigateBack();
		}
	}
};
</script>

<style scoped>
.container {
	padding: 0 16rpx;
	background-color: #f8fafb;
	min-height: 100vh;
	padding-bottom: 20rpx;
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

/* 订单列表样式 */
.order-list {
	margin-top: 16rpx;
	gap: 16rpx;
	display: flex;
	flex-direction: column;
}

.empty-order {
	background-color: #ffffff;
	padding: 100rpx 0;
	border-radius: 24rpx;
	text-align: center;
	margin-top: 40rpx;
}

.empty-text {
	font-size: 28rpx;
	color: #3f484a;
}

.order-card {
	background-color: #ffffff;
	padding: 32rpx;
	border-radius: 32rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.order-header {
	display: flex;
	justify-content: space-between;
	align-items: flex-start;
	margin-bottom: 32rpx;
}

.order-tags {
	display: flex;
	gap: 8rpx;
}

.tag {
	padding: 4rpx 16rpx;
	border-radius: 16rpx;
	font-size: 20rpx;
	font-weight: bold;
}

.tag.express {
	background-color: #005f66;
	color: #8fd6de;
}

.tag.food {
	background-color: #cee4e8;
	color: #52666a;
}

.tag.large {
	background-color: rgba(0, 95, 102, 0.05);
	color: #005f66;
}

.order-profit {
	text-align: right;
}

.profit-label {
	font-size: 20rpx;
	color: #3f484a;
	display: block;
	margin-bottom: 4rpx;
}

.profit-value {
	font-size: 36rpx;
	font-weight: bold;
	color: #005f66;
}

/* 订单路线样式 */
.order-route {
	position: relative;
	margin-bottom: 32rpx;
}

.route-item {
	display: flex;
	align-items: flex-start;
	gap: 16rpx;
	position: relative;
	z-index: 1;
}

.route-item:first-child {
	margin-bottom: 32rpx;
}

.route-dot {
	width: 40rpx;
	height: 40rpx;
	border-radius: 50%;
	flex-shrink: 0;
	margin-top: 8rpx;
}

.route-dot.start {
	background-color: rgba(0, 95, 102, 0.1);
	position: relative;
}

.route-dot.start::after {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 12rpx;
	height: 12rpx;
	background-color: #005f66;
	border-radius: 50%;
}

.route-dot.end {
	background-color: rgba(97, 50, 13, 0.1);
	position: relative;
}

.route-dot.end::after {
	content: '';
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 12rpx;
	height: 12rpx;
	background-color: #61320d;
	border-radius: 50%;
}

.route-info {
	flex: 1;
}

.route-location {
	font-size: 30rpx;
	font-weight: 600;
	color: #191c1d;
	display: block;
	margin-bottom: 4rpx;
}

.route-distance {
	font-size: 24rpx;
	color: #3f484a;
}

.route-line {
	position: absolute;
	left: 19rpx;
	top: 48rpx;
	bottom: 48rpx;
	width: 2rpx;
	background-color: rgba(190, 200, 201, 0.3);
}

/* 订单时限样式 */
.order-time-limit {
	display: flex;
	align-items: center;
	gap: 8rpx;
	margin-bottom: 24rpx;
}

.time-icon {
	font-size: 24rpx;
}

.time-text {
	font-size: 22rpx;
	color: #3f484a;
}

/* 订单底部样式 */
.order-footer {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding-top: 20rpx;
	border-top: 1rpx solid #e1e3e4;
}

.order-time {
	font-size: 20rpx;
	color: #3f484a;
}

.order-status {
	font-size: 22rpx;
	color: #005f66;
	background-color: rgba(0, 95, 102, 0.1);
	padding: 4rpx 16rpx;
	border-radius: 20rpx;
}
</style>