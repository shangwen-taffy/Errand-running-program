<template>
	<view class="container">
		<!-- 关于我们内容 -->
		<view class="about-content">
			<view class="app-logo">
				<text class="logo-icon">🚀</text>
				<text class="app-name">武大跑腿</text>
			</view>
			<view class="app-version">版本 1.0.0</view>
			<view class="about-text">
				<text>武大跑腿是专为武汉大学师生打造的校园服务平台，提供快递代取、外卖代拿、帮排队、帮买等多种服务。</text>
				<text>我们致力于为师生提供便捷、高效的校园生活服务，让校园生活更加美好。</text>
			</view>
			<view class="contact-info">
				<text class="contact-title">联系我们</text>
				<text class="contact-item">客服电话：400-123-4567</text>
				<text class="contact-item">邮箱：service@wuda跑腿.com</text>
				<text class="contact-item">地址：武汉大学信息学部</text>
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

/* 关于我们内容样式 */
.about-content {
	background-color: #ffffff;
	margin: 30rpx 20rpx;
	border-radius: 24rpx;
	padding: 40rpx 32rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.app-logo {
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-bottom: 40rpx;
}

.logo-icon {
	font-size: 80rpx;
	margin-bottom: 20rpx;
}

.app-name {
	font-size: 36rpx;
	font-weight: bold;
	color: #333333;
}

.app-version {
	font-size: 24rpx;
	color: #999999;
	text-align: center;
	margin-bottom: 40rpx;
}

.about-text {
	font-size: 28rpx;
	color: #666666;
	line-height: 44rpx;
	margin-bottom: 40rpx;
}

.contact-info {
	border-top: 1rpx solid #e5e5e5;
	padding-top: 32rpx;
}

.contact-title {
	font-size: 30rpx;
	font-weight: 600;
	color: #333333;
	margin-bottom: 20rpx;
	display: block;
}

.contact-item {
	font-size: 26rpx;
	color: #666666;
	margin-bottom: 16rpx;
	display: block;
}
</style>