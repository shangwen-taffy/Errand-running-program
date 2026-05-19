<template>
	<view class="container">
		<!-- 隐私政策内容 -->
		<view class="policy-content">
			<view class="policy-title">隐私政策</view>
			<view class="policy-section">
				<text class="section-title">1. 引言</text>
				<text class="section-content">武大跑腿（以下简称"我们"）尊重并保护用户的隐私。本隐私政策描述了我们如何收集、使用、存储和保护您的个人信息。</text>
			</view>
			<view class="policy-section">
				<text class="section-title">2. 我们收集的信息</text>
				<text class="section-content">我们可能收集以下信息：</text>
				<text class="section-content">- 您的姓名、手机号、学号等个人身份信息</text>
				<text class="section-content">- 您的位置信息，用于提供服务</text>
				<text class="section-content">- 您的订单信息和交易记录</text>
				<text class="section-content">- 您的设备信息和使用数据</text>
			</view>
			<view class="policy-section">
				<text class="section-title">3. 我们如何使用您的信息</text>
				<text class="section-content">我们使用您的信息：</text>
				<text class="section-content">- 提供和改进我们的服务</text>
				<text class="section-content">- 处理您的订单和交易</text>
				<text class="section-content">- 与您沟通，提供客服支持</text>
				<text class="section-content">- 发送相关的通知和更新</text>
			</view>
			<view class="policy-section">
				<text class="section-title">4. 信息保护</text>
				<text class="section-content">我们采取各种安全措施保护您的个人信息，包括加密存储、访问控制等。</text>
			</view>
			<view class="policy-section">
				<text class="section-title">5. 信息共享</text>
				<text class="section-content">我们不会向第三方共享您的个人信息，除非：</text>
				<text class="section-content">- 获得您的明确同意</text>
				<text class="section-content">- 遵守法律法规要求</text>
				<text class="section-content">- 保护我们的权利和财产</text>
			</view>
			<view class="policy-section">
				<text class="section-title">6. 隐私政策的变更</text>
				<text class="section-content">我们可能会不时更新本隐私政策，更新后将在应用中公布。</text>
			</view>
			<view class="policy-section">
				<text class="section-title">7. 联系我们</text>
				<text class="section-content">如果您对本隐私政策有任何疑问，请联系我们。</text>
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

/* 隐私政策内容样式 */
.policy-content {
	background-color: #ffffff;
	margin: 30rpx 20rpx;
	border-radius: 24rpx;
	padding: 40rpx 32rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.policy-title {
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	text-align: center;
	margin-bottom: 40rpx;
}

.policy-section {
	margin-bottom: 32rpx;
}

.section-title {
	font-size: 30rpx;
	font-weight: 600;
	color: #333333;
	margin-bottom: 16rpx;
	display: block;
}

.section-content {
	font-size: 26rpx;
	color: #666666;
	line-height: 40rpx;
	margin-bottom: 12rpx;
	display: block;
}
</style>