<template>
	<view class="order-container">
		<!-- 状态标签页 -->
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

		<!-- 订单列表 -->
		<view class="order-list">
			<!-- 进行中订单 -->
			<view v-if="activeTab === 0" class="order-section">
				<view v-if="inProgressOrders.length === 0" class="empty-order">
					<text class="empty-text">暂无进行中的订单</text>
				</view>
				<view v-for="order in inProgressOrders" :key="order.id" class="order-item">
					<view class="order-header">
						<view class="order-left">
							<text class="order-type">{{ order.type }}</text>
							<text class="order-status">进行中</text>
						</view>
						<view class="order-center">
							<text class="order-desc">{{ order.pickupLocation }} · {{ order.deliveryLocation }}</text>
						</view>
						<text class="order-price">¥{{ order.price ? order.price.toFixed(1) : '0.0' }}</text>
					</view>
					<view class="order-actions">
						<button class="action-btn secondary" @click.stop="goToDetail(order.id)">订单详情</button>
						<button class="action-btn secondary" @click.stop="contactUser(order.id)">联系用户</button>
						<button class="action-btn secondary" @click.stop="cancelOrder(order.id)">取消订单</button>
						<button class="action-btn primary" @click.stop="completeOrder(order.id)">完成配送</button>
					</view>
				</view>
			</view>

			<!-- 已完成订单 -->
			<view v-else-if="activeTab === 1" class="order-section">
				<view v-if="completedOrders.length === 0" class="empty-order">
					<text class="empty-text">暂无已完成的订单</text>
				</view>
				<view v-for="order in completedOrders" :key="order.id" class="order-item" @click="goToDetail(order.id)">
					<view class="order-header">
						<view class="order-left">
							<text class="order-type">{{ order.type }}</text>
							<text class="order-status completed">已完成</text>
						</view>
						<view class="order-center">
							<text class="order-desc">{{ order.pickupLocation }} · {{ order.deliveryLocation }}</text>
						</view>
						<text class="order-price">¥{{ order.price ? order.price.toFixed(1) : '0.0' }}</text>
					</view>
				</view>
			</view>

			<!-- 已取消订单 -->
			<view v-else-if="activeTab === 2" class="order-section">
				<view v-if="cancelledOrders.length === 0" class="empty-order">
					<text class="empty-text">暂无已取消的订单</text>
				</view>
				<view v-for="order in cancelledOrders" :key="order.id" class="order-item" @click="goToDetail(order.id)">
					<view class="order-header">
						<view class="order-left">
							<text class="order-type">{{ order.type }}</text>
							<text class="order-status canceled">已取消</text>
						</view>
						<view class="order-center">
							<text class="order-desc">{{ order.pickupLocation }} · {{ order.deliveryLocation }}</text>
						</view>
						<text class="order-price">¥{{ order.price ? order.price.toFixed(1) : '0.0' }}</text>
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
				{ text: '进行中', key: 'inProgress' },
				{ text: '已完成', key: 'completed' },
				{ text: '已取消', key: 'cancelled' }
			],
			activeTab: 0,
			cancelledOrders: [],
			inProgressOrders: [],
			completedOrders: [],
			statusUpdateInterval: null
		};
	},
	onLoad() {
		this.loadOrders();
		this.startStatusUpdate();
	},
	onShow() {
		this.loadOrders();
	},
	onUnload() {
		this.stopStatusUpdate();
	},
	methods: {
		loadOrders() {
			uni.showLoading({ title: '获取订单中...' });
			// 尝试调用云对象
			try {
				const orderCloud = uniCloud.importObject('getorder');
				orderCloud.getAllOrders()
					.then((res) => {
						uni.hideLoading();
						if (res.errCode === 0) {
							this.processOrders(res.data);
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
			// 模拟进行中订单
			this.inProgressOrders = [
				{
					id: '1',
					orderNo: 'WD20240408001',
					type: '取快递',
					status: '已接单',
					pickupLocation: '菜鸟驿站',
					deliveryLocation: '梅园宿舍',
					price: 5.5
				},
				{
					id: '2',
					orderNo: 'WD20240408002',
					type: '拿外卖',
					status: '已接单',
					pickupLocation: '桂园食堂',
					deliveryLocation: '枫园宿舍',
					price: 4.0
				}
			];
			
			// 模拟已完成订单
			this.completedOrders = [
				{
					id: '3',
					orderNo: 'WD20240407001',
					type: '帮买',
					status: '已完成',
					pickupLocation: '工学部超市',
					deliveryLocation: '信息学部宿舍',
					price: 6.5
				},
				{
					id: '4',
					orderNo: 'WD20240407002',
					type: '取快递',
					status: '已完成',
					pickupLocation: '菜鸟驿站',
					deliveryLocation: '湖滨宿舍',
					price: 5.0
				}
			];
			
			// 模拟已取消订单
			this.cancelledOrders = [
				{
					id: '5',
					orderNo: 'WD20240406001',
					type: '帮排队',
					status: '已取消',
					pickupLocation: '万林博物馆',
					deliveryLocation: '万林博物馆',
					price: 8.0
				}
			];
		},
		formatOrder(order) {
			const typeMap = {
				express: '取快递',
				food: '拿外卖',
				queue: '帮排队',
				buy: '帮买'
			};
			const statusMap = {
				pending: '待接单',
				accepted: '已接单',
				delivered: '骑手已送达',
				completed: '已完成',
				paid: '用户已付款',
				cancelled: '已取消'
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
				deliveryLocation = pickupLocation;
			} else if (order.buyInfo) {
				pickupLocation = order.buyInfo.buyLocation || pickupLocation;
				deliveryLocation = order.buyInfo.deliveryLocation || deliveryLocation;
			}
			
			return {
				id: order._id,
				orderNo: order.orderNo || order._id,
				type: typeMap[order.type] || order.type,
				status: statusMap[order.status] || order.status,
				pickupLocation: pickupLocation,
				deliveryLocation: deliveryLocation,
				price: order.price,
				details: order
			};
		},
		processOrders(orders) {
			// 清空现有订单
			this.inProgressOrders = [];
			this.completedOrders = [];
			this.cancelledOrders = [];
			
			// 处理订单数据
			orders.forEach(order => {
				const formattedOrder = this.formatOrder(order);
				
				if (order.status === 'accepted') {
					this.inProgressOrders.push(formattedOrder);
				} else if (order.status === 'delivered' || order.status === 'completed' || order.status === 'paid') {
					this.completedOrders.push(formattedOrder);
				} else if (order.status === 'cancelled') {
					this.cancelledOrders.push(formattedOrder);
				}
			});
		},
		saveOrders() {
			const orders = {
				cancelledOrders: this.cancelledOrders,
				inProgressOrders: this.inProgressOrders,
				completedOrders: this.completedOrders
			};
			uni.setStorageSync('riderOrders', orders);
		},
		switchTab(index) {
			this.activeTab = index;
		},
		goToDetail(orderId) {
			uni.navigateTo({
				url: `/pages/orderDetail/orderDetail?id=${orderId}`
			});
		},
		contactUser(orderId) {
			uni.switchTab({
				url: '/pages/message/message'
			});
		},
		cancelOrder(orderId) {
			uni.showLoading({ title: '取消订单中...' });
			const orderCloud = uniCloud.importObject('getorder');
			orderCloud.updateOrderStatus(orderId, 'cancelled')
				.then((res) => {
					uni.hideLoading();
					if (res.errCode === 0) {
						const index = this.inProgressOrders.findIndex(order => order.id === orderId);
						if (index !== -1) {
							const order = this.inProgressOrders[index];
							order.status = 'cancelled';
							this.inProgressOrders.splice(index, 1);
							this.cancelledOrders.unshift(order);
							uni.showToast({
								title: '订单取消成功',
								icon: 'success'
							});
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
		},
		completeOrder(orderId) {
			uni.showLoading({ title: '完成配送中...' });
			const orderCloud = uniCloud.importObject('getorder');
			orderCloud.updateOrderStatus(orderId, 'delivered')
				.then((res) => {
					uni.hideLoading();
					if (res.errCode === 0) {
						uni.showToast({
							title: '配送完成',
							icon: 'success'
						});
						// 重新加载订单列表
						this.loadOrders();
						// 切换到已完成标签页
						this.activeTab = 1;
					} else {
						uni.showToast({
							title: res.errMsg || '完成配送失败',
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
		},
		// 启动订单状态自动更新
		startStatusUpdate() {
			this.statusUpdateInterval = setInterval(() => {
				this.loadOrders();
			}, 30000); // 每30秒更新一次
		},
		// 停止订单状态自动更新
		stopStatusUpdate() {
			if (this.statusUpdateInterval) {
				clearInterval(this.statusUpdateInterval);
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
	max-width: 33.33%;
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
	gap: 16rpx;
}

.order-left {
	display: flex;
	align-items: center;
	gap: 20rpx;
	flex: 0 0 auto;
}

.order-center {
	flex: 1;
	text-align: center;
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

.order-status.canceled {
	background-color: #fff2f0;
	color: #ff4d4f;
}

.order-price {
	font-size: 36rpx;
	font-weight: 600;
	color: #ff4d4f;
	flex: 0 0 auto;
}

.order-desc {
	font-size: 28rpx;
	color: #666666;
	line-height: 40rpx;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.order-actions {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 4rpx;
	margin-top: 10rpx;
}

.action-btn {
	padding: 20rpx 8rpx;
	border-radius: 12rpx;
	font-size: 20rpx;
	font-weight: 600;
	border: none;
	outline: none;
	transition: all 0.2s;
	white-space: nowrap;
	text-align: center;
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
</style>
