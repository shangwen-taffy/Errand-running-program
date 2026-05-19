<template>
	<view class="container">
		<!-- 账号安全选项 -->
		<view class="security-options">
			<view class="option-item" @tap="bindPhone">
				<text class="option-text">绑定手机号</text>
				<text class="option-arrow">→</text>
			</view>
			<view class="option-item" @tap="bindWechat">
				<text class="option-text">绑定微信</text>
				<text class="option-arrow">→</text>
			</view>
			<view class="option-item" @tap="modifyPassword">
				<text class="option-text">修改密码</text>
				<text class="option-arrow">→</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	methods: {
		bindPhone() {
			// 绑定手机号
			uni.showToast({
				title: '绑定手机号功能开发中',
				icon: 'none'
			});
		},
		bindWechat() {
			// 绑定微信
			uni.showToast({
				title: '绑定微信功能开发中',
				icon: 'none'
			});
		},
		modifyPassword() {
			// 跳转到修改密码页面
			uni.navigateTo({
				url: '/pages/change-password/change-password'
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

/* 账号安全选项样式 */
.security-options {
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

.option-arrow {
	font-size: 28rpx;
	color: #999999;
}
</style>