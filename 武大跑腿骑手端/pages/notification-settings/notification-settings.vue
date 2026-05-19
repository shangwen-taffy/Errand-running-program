<template>
	<view class="container">
		<!-- 通知设置选项 -->
		<view class="notification-options">
			<view class="option-item">
				<text class="option-text">新订单通知</text>
				<switch class="option-switch" checked></switch>
			</view>
			<view class="option-item">
				<text class="option-text">订单状态更新</text>
				<switch class="option-switch" checked></switch>
			</view>
			<view class="option-item">
				<text class="option-text">系统通知</text>
				<switch class="option-switch" checked></switch>
			</view>
			<view class="option-item">
				<text class="option-text">活动通知</text>
				<switch class="option-switch"></switch>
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

/* 通知设置选项样式 */
.notification-options {
	background-color: #ffffff;
	margin: 30rpx 20rpx;
	border-radius: 24rpx;
	overflow: hidden;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.option-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 32rpx;
	border-bottom: 1rpx solid #e5e5e5;
}

.option-item:last-child {
	border-bottom: none;
}

.option-text {
	font-size: 30rpx;
	color: #333333;
}

.option-switch {
	transform: scale(0.8);
}
</style>