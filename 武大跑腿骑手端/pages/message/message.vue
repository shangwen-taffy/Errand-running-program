<template>
	<view class="container">

		<!-- 通告栏 -->
		<view class="notice-bar">
			<text class="notice-icon">⚠️</text>
			<text class="notice-text">由于尚文跑腿小程序正在申请营业执照中，暂无法开通直接微信支付功能，因此请用户和骑手自行沟通完成支付：1.添加微信 2.聊天界面直接发送收款码，付款码 3.线下交易</text>
		</view>

		<!-- 搜索栏 -->
		<view class="search-section">
			<view class="search-input">
				<text class="search-icon">🔍</text>
				<input type="text" placeholder="搜索联系人" class="input" @input="onSearch" />
			</view>
		</view>

		<!-- 消息列表 -->
		<view class="message-list">
			<!-- 系统通知 -->
			<view class="message-item" @click="goToSystemNotice">
				<view class="message-avatar system">
					<text class="avatar-icon">📢</text>
				</view>
				<view class="message-content">
					<view class="message-header">
						<text class="message-title">系统通知</text>
						<text class="message-time">刚刚</text>
					</view>
					<view class="message-preview">
						<text class="preview-text">您有新的待接订单</text>
					</view>
				</view>
				<view class="message-badge" v-if="systemNoticeCount > 0">{{ systemNoticeCount }}</view>
			</view>

			<!-- 官方客服 -->
			<view class="message-item" @click="goToOfficialService">
				<view class="message-avatar service">
					<text class="avatar-icon">💬</text>
				</view>
				<view class="message-content">
					<view class="message-header">
						<text class="message-title">官方客服</text>
						<text class="message-time">10:30</text>
					</view>
					<view class="message-preview">
						<text class="preview-text">您好，请问有什么可以帮助您的？</text>
					</view>
				</view>
				<view class="message-badge" v-if="serviceNoticeCount > 0">{{ serviceNoticeCount }}</view>
			</view>

			<!-- 用户聊天列表 -->
			<view 
				v-for="order in orders" 
				:key="order._id" 
				class="message-item" 
				@click="goToUserChat(order._id, order.userName)"
			>
				<view class="message-avatar user">
					<text class="avatar-icon">👤</text>
				</view>
				<view class="message-content">
					<view class="message-header">
						<text class="message-title">用户 - {{ order.userName }}</text>
						<text class="message-time">{{ formatTime(order.createdAt) }}</text>
					</view>
					<view class="message-preview">
						<text class="preview-text">{{ getOrderTypeText(order.type) }} - ¥{{ order.price }}</text>
					</view>
				</view>
			</view>

			<!-- 空状态 -->
			<view v-if="orders.length === 0" class="empty-state">
				<text class="empty-icon">💭</text>
				<text class="empty-text">暂无联系人</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			systemNoticeCount: 1,
			serviceNoticeCount: 0,
			searchText: '',
			orders: []
		};
	},
	onLoad() {
		// 加载订单数据
		this.loadOrders();
	},
	methods: {
		onSearch(e) {
			this.searchText = e.detail.value;
			// 这里可以添加搜索逻辑
		},
		loadOrders() {
			// 从云对象获取订单列表
			uni.showLoading({ title: '加载联系人中...' });
			const orderCloud = uniCloud.importObject('getorder');
			orderCloud.getAllOrders()
				.then((res) => {
					uni.hideLoading();
					if (res.errCode === 0) {
						// 过滤出已接单的订单
						this.orders = res.data.filter(order => 
							order.status === 'accepted' || 
							order.status === 'delivered' || 
							order.status === 'completed'
						);
					} else {
						uni.showToast({
							title: '加载联系人失败',
							icon: 'none'
						});
					}
				})
				.catch((err) => {
					uni.hideLoading();
					console.error('获取订单失败:', err);
					uni.showToast({
						title: '网络错误，请稍后重试',
						icon: 'none'
					});
				});
		},
		formatTime(timestamp) {
			// 格式化时间
			if (!timestamp) return '';
			const date = new Date(timestamp);
			const now = new Date();
			const diff = now - date;
			const days = Math.floor(diff / (24 * 60 * 60 * 1000));
			
			if (days === 0) {
				return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
			} else if (days === 1) {
				return '昨天 ' + date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
			} else if (days < 7) {
				return days + '天前';
			} else {
				return date.toLocaleDateString('zh-CN');
			}
		},
		getOrderTypeText(type) {
			// 获取订单类型文本
			const typeMap = {
				express: '取快递',
				food: '拿外卖',
				queue: '帮排队',
				buy: '帮买'
			};
			return typeMap[type] || type;
		},
		goToSystemNotice() {
			// 跳转到系统通知页
			uni.showToast({
				title: '系统通知功能开发中',
				icon: 'none'
			});
		},
		goToOfficialService() {
			// 跳转到官方客服
			uni.showToast({
				title: '官方客服功能开发中',
				icon: 'none'
			});
		},
		goToUserChat(orderId, userName) {
			// 跳转到用户聊天界面
			uni.navigateTo({
				url: `/pages/chat/chat?id=${orderId}&userName=${encodeURIComponent(userName)}`
			});
		}
	}
};
</script>

<style scoped>
	.container {
		padding: 0 16rpx;
		background-color: #D5EBE1;
		min-height: 100vh;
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
		color: #005f66;
		font-weight: 500;
	}

	.header-right {
		background-color: #cee4e8;
		padding: 12rpx 32rpx;
		border-radius: 50rpx;
	}

	.balance {
		font-size: 28rpx;
		font-weight: bold;
		color: #00464b;
	}

	/* 通告栏样式 */
	.notice-bar {
		background-color: #fff7e6;
		border: 1rpx solid #ffd591;
		border-radius: 12rpx;
		padding: 16rpx 20rpx;
		margin: 16rpx 0;
		display: flex;
		align-items: flex-start;
		gap: 12rpx;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
	}

	.notice-icon {
		font-size: 28rpx;
		margin-top: 2rpx;
		flex-shrink: 0;
	}

	.notice-text {
		flex: 1;
		font-size: 26rpx;
		color: #d46b08;
		line-height: 36rpx;
	}

	/* 搜索栏样式 */
	.search-section {
		padding: 16rpx 0;
	}

	.search-input {
		display: flex;
		align-items: center;
		background-color: #6CA8AF;
		border-radius: 50rpx;
		padding: 16rpx 24rpx;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
		border: 1rpx solid #6CA8AF;
	}

	.search-icon {
		font-size: 24rpx;
		color: #ffffff;
		margin-right: 12rpx;
	}

	.input {
		flex: 1;
		font-size: 24rpx;
		color: #ffffff;
		background-color: transparent;
		border: none;
		outline: none;
	}

	.input::placeholder {
		color: rgba(255, 255, 255, 0.8);
	}

	/* 消息列表样式 */
	.message-list {
		margin-top: 16rpx;
		gap: 16rpx;
		display: flex;
		flex-direction: column;
	}

	.message-item {
		display: flex;
		align-items: center;
		background-color: #6CA8AF;
		border-radius: 24rpx;
		padding: 24rpx;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
		transition: all 0.3s ease;
		border: 1rpx solid #6CA8AF;
	}

	.message-item:active {
		transform: scale(0.98);
	}

	.message-avatar {
		width: 72rpx;
		height: 72rpx;
		border-radius: 50%;
		display: flex;
		justify-content: center;
		align-items: center;
		margin-right: 20rpx;
		flex-shrink: 0;
	}

	.message-avatar.system {
		background-color: rgba(255, 255, 255, 0.2);
	}

	.message-avatar.service {
		background-color: rgba(255, 255, 255, 0.2);
	}

	.message-avatar.user {
		background-color: rgba(255, 255, 255, 0.2);
		border: 2rpx solid rgba(255, 255, 255, 0.3);
	}

	.avatar-icon {
		font-size: 36rpx;
	}

	.message-content {
		flex: 1;
		min-width: 0;
	}

	.message-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 8rpx;
	}

	.message-title {
		font-size: 28rpx;
		font-weight: 600;
		color: #ffffff;
	}

	.message-time {
		font-size: 20rpx;
		color: rgba(255, 255, 255, 0.8);
	}

	.message-preview {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.preview-text {
		font-size: 24rpx;
		color: rgba(255, 255, 255, 0.8);
		line-height: 36rpx;
	}

	.message-badge {
		background-color: rgba(255, 255, 255, 0.3);
		color: #6CA8AF;
		font-size: 20rpx;
		font-weight: bold;
		min-width: 36rpx;
		height: 36rpx;
		border-radius: 18rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 0 12rpx;
	}

</style>