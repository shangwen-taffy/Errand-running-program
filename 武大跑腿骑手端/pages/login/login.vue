<template>
	<view class="container">
		<!-- 登录表单 -->
		<view class="login-form">
			<view class="welcome-section">
				<text class="welcome-title">欢迎登录</text>
				<text class="welcome-subtitle">武汉大学校园服务</text>
			</view>

			<!-- 微信快捷登录 -->
			<button class="wechat-login-btn" @tap="wechatLogin">
				<text class="wechat-icon">💬</text>
				<text class="wechat-text">微信快捷登录</text>
			</button>

			<!-- 分隔线 -->
			<view class="divider-section">
				<view class="divider-line"></view>
				<text class="divider-text">或</text>
				<view class="divider-line"></view>
			</view>

			<!-- 手机号码登录 -->
			<view class="phone-login-section">
				<view class="form-item">
					<text class="label">手机号码</text>
					<input 
						class="input" 
						type="number" 
						placeholder="请输入手机号码" 
						v-model="phoneNumber"
					/>
				</view>

				<view class="form-item">
					<text class="label">验证码</text>
					<view class="verify-code-container">
						<input 
							class="input verify-input" 
							type="number" 
							placeholder="请输入验证码" 
							v-model="verifyCode"
						/>
						<button 
							class="get-code-btn" 
							@tap="getVerifyCode"
							:disabled="countdown > 0"
						>
							{{ countdown > 0 ? `${countdown}s` : '获取验证码' }}
						</button>
					</view>
				</view>

				<button class="phone-login-btn" @tap="phoneLogin">手机验证码登录</button>
			</view>

			<!-- 用户协议 -->
			<view class="agreement-section">
				<text class="agreement-text">登录即表示同意</text>
				<text class="agreement-link" @tap="goToAgreement">《用户协议》</text>
				<text class="agreement-text">和</text>
				<text class="agreement-link" @tap="goToPrivacy">《隐私政策》</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			phoneNumber: '',
			verifyCode: '',
			countdown: 0,
			timer: null
		};
	},
	methods: {
		wechatLogin() {
			// 微信登录逻辑
			uni.showToast({
				title: '微信快捷登录开发中',
				icon: 'none'
			});
			
			// 模拟微信登录成功
			setTimeout(() => {
				uni.showToast({
					title: '登录成功',
					icon: 'success'
				});
				
				// 保存登录状态到本地存储
				uni.setStorageSync('isLoggedIn', true);
				uni.setStorageSync('userInfo', {
					name: '武大骑手',
					phone: '138****8888'
				});
				
				// 跳转到我的页面
				setTimeout(() => {
					uni.switchTab({
						url: '/pages/mine/mine'
					});
				}, 1500);
			}, 1000);
		},
		getVerifyCode() {
			// 验证手机号码
			if (!this.phoneNumber) {
				uni.showToast({
					title: '请输入手机号码',
					icon: 'none'
				});
				return;
			}
			if (this.phoneNumber.length !== 11) {
				uni.showToast({
					title: '请输入正确的手机号码',
					icon: 'none'
				});
				return;
			}

			// 模拟发送验证码
			uni.showToast({
				title: '验证码已发送',
				icon: 'success'
			});

			// 倒计时功能
			this.countdown = 60;
			this.timer = setInterval(() => {
				this.countdown--;
				if (this.countdown <= 0) {
					clearInterval(this.timer);
					this.timer = null;
				}
			}, 1000);
		},
		phoneLogin() {
			// 验证表单
			if (!this.phoneNumber) {
				uni.showToast({
					title: '请输入手机号码',
					icon: 'none'
				});
				return;
			}
			if (this.phoneNumber.length !== 11) {
				uni.showToast({
					title: '请输入正确的手机号码',
					icon: 'none'
				});
				return;
			}
			if (!this.verifyCode) {
				uni.showToast({
					title: '请输入验证码',
					icon: 'none'
				});
				return;
			}

			// 模拟登录成功
			uni.showToast({
				title: '登录成功',
				icon: 'success'
			});

			// 保存登录状态到本地存储
			uni.setStorageSync('isLoggedIn', true);
			uni.setStorageSync('userInfo', {
				name: '武大骑手',
				phone: this.phoneNumber
			});

			// 跳转到我的页面
			setTimeout(() => {
				uni.switchTab({
					url: '/pages/mine/mine'
				});
			}, 1500);
		},
		goToAgreement() {
			// 跳转到用户协议页面
			uni.showToast({
				title: '用户协议页面开发中',
				icon: 'none'
			});
		},
		goToPrivacy() {
			// 跳转到隐私政策页面
			uni.showToast({
				title: '隐私政策页面开发中',
				icon: 'none'
			});
		}
	},
	onUnload() {
		// 清除定时器
		if (this.timer) {
			clearInterval(this.timer);
			this.timer = null;
		}
	}
};
</script>

<style scoped>
.container {
	background-color: #ffffff;
	min-height: 100vh;
}



/* 登录表单样式 */
.login-form {
	padding: 40rpx 32rpx;
	align-items: center;
	justify-content: center;
}

/* 欢迎部分样式 */
.welcome-section {
	text-align: center;
	margin-bottom: 60rpx;
}

.welcome-title {
	font-size: 40rpx;
	font-weight: bold;
	color: #333333;
	display: block;
	margin-bottom: 16rpx;
}

.welcome-subtitle {
	font-size: 24rpx;
	color: #666666;
	display: block;
}

/* 微信登录按钮样式 */
.wechat-login-btn {
	background-color: #07c160;
	color: #ffffff;
	width: 100%;
	height: 96rpx;
	border-radius: 48rpx;
	font-size: 32rpx;
	font-weight: 600;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 16rpx;
	border: none;
	margin-bottom: 40rpx;
}

.wechat-icon {
	font-size: 40rpx;
}

/* 分隔线样式 */
.divider-section {
	display: flex;
	align-items: center;
	margin-bottom: 40rpx;
}

.divider-line {
	flex: 1;
	height: 1rpx;
	background-color: #e5e5e5;
}

.divider-text {
	padding: 0 32rpx;
	font-size: 24rpx;
	color: #999999;
}

/* 手机登录表单样式 */
.phone-login-section {
	margin-bottom: 40rpx;
}

.form-item {
	margin-bottom: 32rpx;
}

.label {
	font-size: 24rpx;
	color: #333333;
	display: block;
	margin-bottom: 12rpx;
}

.input {
	width: 100%;
	height: 88rpx;
	border: 2rpx solid #e5e5e5;
	border-radius: 16rpx;
	padding: 0 24rpx;
	font-size: 28rpx;
	box-sizing: border-box;
}

.verify-code-container {
	display: flex;
	gap: 20rpx;
	align-items: center;
}

.verify-input {
	flex: 1;
}

.get-code-btn {
	background-color: #ffffff;
	color: #005f66;
	border: 2rpx solid #005f66;
	border-radius: 16rpx;
	padding: 0 32rpx;
	height: 88rpx;
	font-size: 24rpx;
	font-weight: 500;
}

.get-code-btn:disabled {
	background-color: #f5f5f5;
	color: #999999;
	border-color: #e5e5e5;
}

/* 手机验证码登录按钮样式 */
.phone-login-btn {
	background-color: #005f66;
	color: #ffffff;
	width: 100%;
	height: 96rpx;
	border-radius: 48rpx;
	font-size: 32rpx;
	font-weight: 600;
	border: none;
	margin-bottom: 40rpx;
}

/* 用户协议样式 */
.agreement-section {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 8rpx;
}

.agreement-text {
	font-size: 22rpx;
	color: #666666;
}

.agreement-link {
	font-size: 22rpx;
	color: #005f66;
	text-decoration: underline;
}
</style>