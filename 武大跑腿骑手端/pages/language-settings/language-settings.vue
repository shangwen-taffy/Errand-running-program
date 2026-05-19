<template>
	<view class="container">
		<!-- 语言选项 -->
		<view class="language-options">
			<view class="option-item" @tap="selectLanguage('zh-CN')">
				<text class="option-text">简体中文</text>
				<text v-if="currentLanguage === 'zh-CN'" class="option-check">✓</text>
			</view>
			<view class="option-item" @tap="selectLanguage('en-US')">
				<text class="option-text">English</text>
				<text v-if="currentLanguage === 'en-US'" class="option-check">✓</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			currentLanguage: 'zh-CN'
		};
	},
	methods: {
		selectLanguage(lang) {
			this.currentLanguage = lang;
			uni.showToast({
				title: '语言已切换',
				icon: 'success'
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

/* 语言选项样式 */
.language-options {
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
	transition: all 0.3s ease;
}

.option-item:last-child {
	border-bottom: none;
}

.option-item:active {
	background-color: rgba(0, 95, 102, 0.05);
}

.option-text {
	font-size: 30rpx;
	color: #333333;
}

.option-check {
	font-size: 28rpx;
	color: #52666a;
	font-weight: bold;
}
</style>