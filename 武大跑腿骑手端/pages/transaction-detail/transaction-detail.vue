<template>
	<view class="container">
		<!-- 交易记录列表 -->
		<view class="transaction-list">
			<view class="transaction-item">
				<view class="transaction-header">
					<text class="transaction-title">订单收入</text>
					<text class="transaction-amount">+¥15.00</text>
				</view>
				<view class="transaction-info">
					<text class="transaction-time">2024-04-02 11:15:30</text>
					<text class="transaction-order">订单号：2024040211153001</text>
				</view>
			</view>

			<view class="transaction-item">
				<view class="transaction-header">
					<text class="transaction-title">订单收入</text>
					<text class="transaction-amount">+¥12.00</text>
				</view>
				<view class="transaction-info">
					<text class="transaction-time">2024-04-02 10:30:22</text>
					<text class="transaction-order">订单号：2024040210302201</text>
				</view>
			</view>

			<view class="transaction-item">
				<view class="transaction-header">
					<text class="transaction-title">提现</text>
					<text class="transaction-amount withdraw">-¥50.00</text>
				</view>
				<view class="transaction-info">
					<text class="transaction-time">2024-04-01 16:45:10</text>
					<text class="transaction-order">提现单号：2024040116451001</text>
				</view>
			</view>

			<view class="transaction-item">
				<view class="transaction-header">
					<text class="transaction-title">订单收入</text>
					<text class="transaction-amount">+¥8.00</text>
				</view>
				<view class="transaction-info">
					<text class="transaction-time">2024-04-01 09:20:45</text>
					<text class="transaction-order">订单号：2024040109204501</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	methods: {
	}
};
</script>

<style scoped>
.container {
	background-color: #f5f5f5;
	min-height: 100vh;
}

/* 交易记录列表样式 */
.transaction-list {
	margin-top: 30rpx;
}

.transaction-item {
	background-color: #ffffff;
	padding: 32rpx;
	margin-bottom: 20rpx;
	border-radius: 24rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
	margin-left: 20rpx;
	margin-right: 20rpx;
}

.transaction-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 16rpx;
}

.transaction-title {
	font-size: 30rpx;
	color: #333333;
	font-weight: 600;
}

.transaction-amount {
	font-size: 32rpx;
	font-weight: bold;
	color: #52666a;
}

.transaction-amount.withdraw {
	color: #ff4d4f;
}

.transaction-info {
	border-top: 1rpx solid #f0f0f0;
	padding-top: 16rpx;
}

.transaction-time {
	font-size: 24rpx;
	color: #999999;
	margin-bottom: 8rpx;
	display: block;
}

.transaction-order {
	font-size: 24rpx;
	color: #999999;
	display: block;
}
</style>