<template>
	<view class="container">

		<!-- 用户信息区域 -->
		<view v-if="!isLoggedIn" class="user-section" @tap="goToLogin">
			<view class="user-info">
				<view class="avatar-wrapper">
					<text class="avatar-placeholder">👤</text>
				</view>
				<view class="user-details">
					<text class="user-name">点击登录</text>
					<text class="login-prompt">微信登录/手机验证码登录</text>
				</view>
				<view class="campus-tag">武大校园服务</view>
			</view>
		</view>
		<!-- 已登录状态 -->
		<view v-else class="user-section" @tap="goToPersonalInfo">
			<view class="user-info">
				<view class="avatar-wrapper">
					<image v-if="userInfo.avatar" class="avatar-image" :src="userInfo.avatar" mode="aspectFill"></image>
					<text v-else class="avatar-placeholder">👤</text>
				</view>
				<view class="user-details">
					<text class="user-name">{{ userInfo.name }}</text>
					<text v-if="authInfo.studentId" class="student-id">学号: {{ authInfo.studentId }}</text>
					<view v-else class="online-status">
						<text class="status-icon">●</text>
						<text class="status-text">在线</text>
					</view>
				</view>
				<view class="user-actions">
					<view class="campus-tag">武大校园服务</view>
					<text class="arrow-icon">→</text>
				</view>
			</view>
		</view>

		<!-- 订单状态统计 -->
		<view class="order-stats-section">
			<view class="stats-grid">
				<view class="stat-item">
					<text class="stat-number">0</text>
					<text class="stat-label">未收款</text>
				</view>
				<view class="stat-item">
					<text class="stat-number">1</text>
					<text class="stat-label">进行中</text>
				</view>
				<view class="stat-item">
					<text class="stat-number">0</text>
					<text class="stat-label">已完成</text>
				</view>
				<view class="stat-item">
					<text class="stat-number">0</text>
					<text class="stat-label">已收款</text>
				</view>
			</view>
		</view>

		<!-- 功能菜单 -->
		<view class="function-menu-section">
			<view class="menu-item" @click="goToPage('/pages/identity-auth/identity-auth')">
				<text class="menu-icon">📋</text>
				<text class="menu-text">身份认证</text>
				<text class="menu-arrow">→</text>
			</view>
			<view class="menu-item" @click="goToPage('/pages/wallet/wallet')">
			<text class="menu-icon">💰</text>
			<text class="menu-text">钱包</text>
			<text class="menu-arrow">→</text>
		</view>
			<view class="menu-item" @click="goToPage('/pages/service-center/service-center')">
				<text class="menu-icon">💬</text>
				<text class="menu-text">客服中心</text>
				<text class="menu-arrow">→</text>
			</view>
			<view class="menu-item" @click="goToPage('/pages/settings/settings')">
				<text class="menu-icon">⚙️</text>
				<text class="menu-text">设置</text>
				<text class="menu-arrow">→</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isLoggedIn: false, // 默认未登录
			userInfo: {
				name: '武大骑手',
				phone: ''
			},
			authInfo: {
				name: '',
				studentId: ''
			}
		};
	},
	onLoad() {
		// 从本地存储加载登录状态
		this.loadLoginStatus();
	},
	onShow() {
		// 每次页面显示时重新加载登录状态
		this.loadLoginStatus();
	},
	methods: {
		loadLoginStatus() {
			// 从本地存储获取登录状态
			const isLoggedIn = uni.getStorageSync('isLoggedIn');
			const userInfo = uni.getStorageSync('userInfo');
			const authInfo = uni.getStorageSync('authInfo');
			
			if (isLoggedIn) {
				this.isLoggedIn = true;
				this.userInfo = userInfo || this.userInfo;
				this.authInfo = authInfo || this.authInfo;
			} else {
				this.isLoggedIn = false;
			}
		},
		goToLogin() {
			// 跳转到登录页面
			uni.navigateTo({
				url: '/pages/login/login'
			});
		},
		goToPersonalInfo() {
			// 跳转到个人信息页面
			uni.navigateTo({
				url: '/pages/personalInfo/personalInfo'
			});
		},
		goToPage(url) {
			if (!this.isLoggedIn) {
				uni.showToast({
					title: '请先登录',
					icon: 'none'
				});
				return;
			}
			uni.navigateTo({
				url: url
			});
		}
	}
};
</script>

<style scoped>
	.container {
		background-color: #D5EBE1;
		min-height: 100vh;
	}

	/* 顶部导航栏样式 */
	.nav-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		height: 88rpx;
		padding: 0 32rpx;
		background-color: #D5EBE1;
		border-bottom: 1rpx solid #6CA8AF;
	}

	.nav-title {
		font-size: 32rpx;
		font-weight: 600;
		color: #333333;
	}

	.nav-right {
		display: flex;
		align-items: center;
		gap: 20rpx;
	}

	.nav-icon {
		font-size: 32rpx;
		color: #666666;
	}

	.nav-switch {
		transform: scale(0.8);
	}

	/* 用户信息区域样式 */
	.user-section {
		background-color: #D5EBE1;
		padding: 60rpx 32rpx;
	}

	.user-info {
		display: flex;
		align-items: center;
		gap: 20rpx;
		position: relative;
	}

	.avatar-wrapper {
		width: 120rpx;
		height: 120rpx;
		border-radius: 50%;
		background-color: #ffffff;
		display: flex;
		align-items: center;
		justify-content: center;
		border: 2rpx solid #6CA8AF;
	}

	.avatar-placeholder {
		font-size: 60rpx;
		color: #999999;
	}

	.avatar-image {
		width: 100%;
		height: 100%;
		border-radius: 50%;
		object-fit: cover;
	}

	.user-details {
		flex: 1;
		margin-right: 20rpx;
	}

	.user-name {
		font-size: 40rpx;
		font-weight: 600;
		color: #333333;
		display: block;
		margin-bottom: 4rpx;
	}

	.student-id {
		font-size: 28rpx;
		color: #333333;
		display: block;
	}

	.login-prompt {
		font-size: 22rpx;
		color: #666666;
		display: block;
	}

	.online-status {
		display: flex;
		align-items: center;
		gap: 8rpx;
	}

	.status-icon {
		font-size: 16rpx;
		color: #22c55e;
	}

	.status-text {
		font-size: 22rpx;
		color: #666666;
	}

	.user-actions {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 8rpx;
		position: absolute;
		right: 32rpx;
	}

	.campus-tag {
			background-color: #D5EBE1;
			color: #6CA8AF;
			font-size: 20rpx;
			padding: 8rpx 16rpx;
			border-radius: 20rpx;
			border: 1rpx solid #6CA8AF;
		}

		.arrow-icon {
			font-size: 28rpx;
			color: #6CA8AF;
			font-weight: bold;
		}

		/* 订单状态统计样式 */
		.order-stats-section {
				background-color: #6CA8AF;
				padding: 32rpx 0;
				margin: 30rpx 20rpx;
				border-radius: 24rpx;
				box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
				border: 1rpx solid #6CA8AF;
			}

		.stats-grid {
			display: grid;
			grid-template-columns: 1fr 1fr 1fr 1fr;
			gap: 0;
		}

		.stat-item {
				display: flex;
				flex-direction: column;
				align-items: center;
				padding: 20rpx 0;
				border-right: 1rpx solid rgba(255, 255, 255, 0.3);
			}

			.stat-item:last-child {
				border-right: none;
			}

			.stat-number {
				font-size: 36rpx;
				font-weight: 600;
				color: #ffffff;
				margin-bottom: 8rpx;
			}

			.stat-label {
				font-size: 22rpx;
				color: rgba(255, 255, 255, 0.8);
			}

		/* 功能菜单样式 */
		.function-menu-section {
				background-color: #6CA8AF;
				margin: 0 20rpx 30rpx 20rpx;
				border-radius: 24rpx;
				box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
				overflow: hidden;
				border: 1rpx solid #6CA8AF;
			}

			.menu-item {
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 32rpx;
				border-bottom: 1rpx solid rgba(255, 255, 255, 0.3);
				transition: all 0.3s ease;
				background-color: transparent;
			}

			.menu-item:last-child {
				border-bottom: none;
			}

			.menu-item:active {
				background-color: rgba(255, 255, 255, 0.1);
			}

			.menu-icon {
				font-size: 32rpx;
				margin-right: 24rpx;
				color: #ffffff;
			}

			.menu-text {
				font-size: 30rpx;
				color: #ffffff;
				flex: 1;
			}

			.menu-arrow {
				font-size: 28rpx;
				color: rgba(255, 255, 255, 0.8);
			}

</style>