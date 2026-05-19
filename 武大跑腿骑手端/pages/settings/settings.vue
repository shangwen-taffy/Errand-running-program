<template>
	<view class="container">
		<!-- 设置菜单 -->
		<view class="settings-menu">
			<!-- 账号设置 -->
			<view class="menu-section">
				<view class="section-title">账号设置</view>
				<view class="menu-item" @tap="goToPage('/pages/account-security/account-security')">
					<text class="menu-text">账号与安全</text>
					<text class="menu-arrow">→</text>
				</view>
				<view class="menu-item" @tap="goToPage('/pages/change-password/change-password')">
					<text class="menu-text">修改密码</text>
					<text class="menu-arrow">→</text>
				</view>
			</view>

			<!-- 通用设置 -->
			<view class="menu-section">
				<view class="section-title">通用设置</view>
				<view class="menu-item" @tap="goToPage('/pages/notification-settings/notification-settings')">
					<text class="menu-text">通知设置</text>
					<text class="menu-arrow">→</text>
				</view>
				<view class="menu-item" @tap="goToPage('/pages/language-settings/language-settings')">
					<text class="menu-text">语言设置</text>
					<text class="menu-arrow">→</text>
				</view>
				<view class="menu-item" @tap="goToPage('/pages/about-us/about-us')">
					<text class="menu-text">关于我们</text>
					<text class="menu-arrow">→</text>
				</view>
			</view>

			<!-- 其他 -->
			<view class="menu-section">
				<view class="section-title">其他</view>
				<view class="menu-item" @tap="goToPage('/pages/privacy-policy/privacy-policy')">
					<text class="menu-text">隐私政策</text>
					<text class="menu-arrow">→</text>
				</view>
				<view class="menu-item" @tap="goToPage('/pages/user-agreement/user-agreement')">
					<text class="menu-text">用户协议</text>
					<text class="menu-arrow">→</text>
				</view>
			</view>
		</view>

		<!-- 退出登录按钮 -->
		<button class="logout-btn" @tap="logout">退出登录</button>
	</view>
</template>

<script>
export default {
	methods: {
		goToPage(url) {
			// 跳转到指定页面
			uni.navigateTo({
				url: url
			});
		},
		logout() {
			// 退出登录
			uni.showModal({
				title: '退出登录',
				content: '确定要退出登录吗？',
				confirmText: '确定',
				cancelText: '取消',
				success: (res) => {
					if (res.confirm) {
						// 清除登录状态
						uni.removeStorageSync('isLoggedIn');
						uni.removeStorageSync('userInfo');
						uni.removeStorageSync('authInfo');
						
						// 显示退出成功提示
						uni.showToast({
							title: '已退出登录',
							icon: 'success'
						});
						
						// 返回到我的页面
						setTimeout(() => {
							uni.navigateBack({
								delta: 1
							});
						}, 1500);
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

/* 设置菜单样式 */
.settings-menu {
	margin-top: 0;
}

.menu-section {
	background-color: #ffffff;
	margin: 0 20rpx 30rpx 20rpx;
	border-radius: 24rpx;
	overflow: hidden;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.menu-section:first-child {
	margin-top: 30rpx;
}

.section-title {
	font-size: 28rpx;
	color: #666666;
	padding: 20rpx 32rpx;
	background-color: #f5f5f5;
}

.menu-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 32rpx;
	border-bottom: 1rpx solid #e5e5e5;
	transition: all 0.3s ease;
	background-color: #ffffff;
}

.menu-item:last-child {
	border-bottom: none;
}

.menu-item:active {
	background-color: rgba(0, 95, 102, 0.05);
}

.menu-text {
	font-size: 30rpx;
	color: #333333;
}

.menu-arrow {
	font-size: 28rpx;
	color: #999999;
}

/* 退出登录按钮样式 */
.logout-btn {
	width: 90%;
	height: 96rpx;
	background-color: #ff4d4f;
	color: #ffffff;
	border-radius: 16rpx;
	font-size: 32rpx;
	font-weight: 600;
	border: none;
	margin: 60rpx auto 0;
	display: block;
}
</style>