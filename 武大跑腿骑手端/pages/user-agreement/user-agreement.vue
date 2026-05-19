<template>
	<view class="container">
		<!-- 用户协议内容 -->
		<view class="agreement-content">
			<view class="agreement-title">用户协议</view>
			<view class="agreement-section">
				<text class="section-title">1. 协议的接受</text>
				<text class="section-content">使用武大跑腿服务，即表示您同意接受本用户协议的全部条款和条件。</text>
			</view>
			<view class="agreement-section">
				<text class="section-title">2. 用户账户</text>
				<text class="section-content">您需要注册一个账户才能使用我们的服务。您应提供真实、准确的信息，并保持信息的更新。</text>
			</view>
			<view class="agreement-section">
				<text class="section-title">3. 服务内容</text>
				<text class="section-content">我们提供快递代取、外卖代拿、帮排队、帮买等校园服务。具体服务内容可能会根据实际情况调整。</text>
			</view>
			<view class="agreement-section">
				<text class="section-title">4. 用户义务</text>
				<text class="section-content">您应：</text>
				<text class="section-content">- 遵守法律法规和本协议</text>
				<text class="section-content">- 不利用服务从事违法活动</text>
				<text class="section-content">- 保护好自己的账户信息</text>
				<text class="section-content">- 尊重其他用户和服务提供者</text>
			</view>
			<view class="agreement-section">
				<text class="section-title">5. 服务费用</text>
				<text class="section-content">使用我们的服务可能需要支付一定的费用，具体费用标准会在服务页面明确说明。</text>
			</view>
			<view class="agreement-section">
				<text class="section-title">6. 违约责任</text>
				<text class="section-content">如您违反本协议，我们有权采取相应的措施，包括但不限于暂停或终止您的账户。</text>
			</view>
			<view class="agreement-section">
				<text class="section-title">7. 协议的变更</text>
				<text class="section-content">我们可能会不时修改本协议，修改后将在应用中公布。</text>
			</view>
			<view class="agreement-section">
				<text class="section-title">8. 法律适用</text>
				<text class="section-content">本协议的订立、执行、解释及争议的解决均适用中华人民共和国法律。</text>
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

/* 用户协议内容样式 */
.agreement-content {
	background-color: #ffffff;
	margin: 30rpx 20rpx;
	border-radius: 24rpx;
	padding: 40rpx 32rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.agreement-title {
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
	text-align: center;
	margin-bottom: 40rpx;
}

.agreement-section {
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