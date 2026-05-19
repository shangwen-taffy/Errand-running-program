<template>
	<view class="container">
		<!-- 钱包余额 -->
		<view class="balance-section">
			<view class="balance-amount">¥0.00</view>
			<view class="balance-label">余额</view>
		</view>

		<!-- 收支明细 -->
		<view class="transaction-section">
			<view class="section-header">
				<text class="section-title">收支明细</text>
				<view class="section-action" @tap="goToTransactionDetail">
					<text class="action-text">查看全部</text>
					<text class="action-arrow">→</text>
				</view>
			</view>

			<!-- 交易记录 -->
			<view class="transaction-list">
				<view class="transaction-item">
					<view class="transaction-info">
						<text class="transaction-title">订单收入</text>
						<text class="transaction-time">2024-04-02 11:15</text>
					</view>
					<text class="transaction-amount">+¥15.00</text>
				</view>

				<view class="transaction-item">
					<view class="transaction-info">
						<text class="transaction-title">订单收入</text>
						<text class="transaction-time">2024-04-02 10:30</text>
					</view>
					<text class="transaction-amount">+¥12.00</text>
				</view>
			</view>
		</view>

		<!-- 提现按钮 -->
		<button class="withdraw-btn" @tap="withdraw">提现</button>
	</view>
</template>

<script>
export default {
	methods: {
		goToTransactionDetail() {
			// 跳转到交易明细详情页
			uni.navigateTo({
				url: '/pages/transaction-detail/transaction-detail'
			});
		},
		withdraw() {
			// 提现功能
			uni.showModal({
				title: '提现',
				content: '确定要提现吗？',
				confirmText: '确定',
				cancelText: '取消',
				success: (res) => {
					if (res.confirm) {
						uni.showToast({
							title: '提现申请已提交',
							icon: 'success'
						});
					}
				}
			});
		}
	}
};
</script>

<style scoped>
.container {
	background-color: #f5f5f5;
	min-height: 100vh;
}

/* 钱包余额样式 */
.balance-section {
	background-color: #52666a;
	color: #ffffff;
	padding: 60rpx 32rpx;
	text-align: center;
	border-radius: 24rpx;
	margin: 30rpx 20rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.balance-amount {
	font-size: 60rpx;
	font-weight: bold;
	margin-bottom: 16rpx;
}

.balance-label {
	font-size: 28rpx;
	opacity: 0.8;
}

/* 收支明细样式 */
.transaction-section {
	background-color: #ffffff;
	border-radius: 24rpx;
	margin: 0 20rpx 30rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
	overflow: hidden;
}

.section-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 32rpx;
	border-bottom: 1rpx solid #e5e5e5;
}

.section-title {
	font-size: 30rpx;
	font-weight: 600;
	color: #333333;
}

.section-action {
	display: flex;
	align-items: center;
	gap: 8rpx;
}

.action-text {
	font-size: 24rpx;
	color: #666666;
}

.action-arrow {
	font-size: 20rpx;
	color: #999999;
}

/* 交易记录样式 */
.transaction-list {
	padding: 0 32rpx;
}

.transaction-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 32rpx 0;
	border-bottom: 1rpx solid #f0f0f0;
}

.transaction-item:last-child {
	border-bottom: none;
}

.transaction-info {
	flex: 1;
}

.transaction-title {
	font-size: 28rpx;
	color: #333333;
	margin-bottom: 8rpx;
	display: block;
}

.transaction-time {
	font-size: 22rpx;
	color: #999999;
}

.transaction-amount {
	font-size: 30rpx;
	font-weight: 600;
	color: #52666a;
}

/* 提现按钮样式 */
.withdraw-btn {
	width: 90%;
	height: 96rpx;
	background-color: #52666a;
	color: #ffffff;
	border-radius: 16rpx;
	font-size: 32rpx;
	font-weight: 600;
	border: none;
	margin: 60rpx auto 0;
	display: block;
}
</style>